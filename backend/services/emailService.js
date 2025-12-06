const nodemailer = require("nodemailer");
const Imap = require("imap");
const { simpleParser } = require("mailparser");
require("dotenv").config();

// Create email transporter for sending
const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: process.env.EMAIL_PORT,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
});

// Send RFP to vendor
const sendRFPEmail = async (vendorEmail, vendorName, rfpData) => {
  try {
    // Format requirements in a readable way
    let requirementsText = "";
    const req = rfpData.requirements;

    if (req.items && Array.isArray(req.items)) {
      requirementsText += "\nItems Requested:\n";
      req.items.forEach((item) => {
        const quantity =
          req.quantity && req.quantity[item] ? req.quantity[item] : "";
        requirementsText += `  • ${quantity ? quantity + " " : ""}${
          item.charAt(0).toUpperCase() + item.slice(1)
        }\n`;
      });
    }

    if (
      req.specifications &&
      Array.isArray(req.specifications) &&
      req.specifications[0] !== "technical specifications"
    ) {
      requirementsText += "\nSpecifications:\n";
      req.specifications.forEach((spec) => {
        requirementsText += `  • ${spec}\n`;
      });
    }

    // Format deadline nicely
    const deadlineDate = new Date(rfpData.deadline);
    const formattedDeadline = deadlineDate.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });

    const emailContent = `
Dear ${vendorName},

We are pleased to invite you to submit a proposal for the following Request for Proposal (RFP):

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

RFP TITLE: ${rfpData.title}

DESCRIPTION:
${rfpData.description}

REQUIREMENTS:${requirementsText}

BUDGET: $${parseFloat(rfpData.budget).toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}

SUBMISSION DEADLINE: ${formattedDeadline}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PROPOSAL SUBMISSION REQUIREMENTS:

Please reply to this email with your proposal including the following information:

1. Pricing Breakdown
   - Unit prices for each item
   - Total cost including taxes
   
2. Delivery Timeline
   - Expected delivery date
   - Shipping method
   
3. Warranty & Support
   - Warranty period
   - Support terms
   
4. Payment Terms
   - Payment schedule
   - Accepted payment methods
   
5. Additional Information
   - Product specifications
   - Any value-added services
   - References (if applicable)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

We look forward to receiving your competitive proposal.

Should you have any questions regarding this RFP, please feel free to contact us.

Best regards,
Procurement Team

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    `;

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: vendorEmail,
      subject: `RFP: ${rfpData.title}`,
      text: emailContent,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log(`✅ Email sent to ${vendorEmail}: ${info.messageId}`);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error("Email sending error:", error.message);
    throw new Error("Failed to send email: " + error.message);
  }
};

// Listen for incoming emails (vendor responses)
const startEmailListener = (onNewEmail) => {
  const imap = new Imap({
    user: process.env.IMAP_USER,
    password: process.env.IMAP_PASSWORD,
    host: process.env.IMAP_HOST,
    port: process.env.IMAP_PORT,
    tls: true,
    tlsOptions: { rejectUnauthorized: false },
  });

  function openInbox(cb) {
    imap.openBox("INBOX", false, cb);
  }

  imap.once("ready", () => {
    console.log("✅ Email listener connected");
    openInbox((err, box) => {
      if (err) throw err;
      console.log("📬 Watching for new emails...");

      imap.on("mail", (numNewMsgs) => {
        console.log(`📧 ${numNewMsgs} new email(s) received`);

        // Fetch the latest unread email
        const fetch = imap.seq.fetch(box.messages.total + ":*", {
          bodies: "",
          struct: true,
        });

        fetch.on("message", (msg, seqno) => {
          msg.on("body", (stream, info) => {
            simpleParser(stream, async (err, parsed) => {
              if (err) {
                console.error("Error parsing email:", err);
                return;
              }

              const emailData = {
                from: parsed.from.value[0].address,
                subject: parsed.subject,
                text: parsed.text,
                html: parsed.html,
                date: parsed.date,
              };

              console.log("📩 New proposal received from:", emailData.from);

              // Call callback with parsed email
              if (onNewEmail) {
                onNewEmail(emailData);
              }
            });
          });
        });

        fetch.once("end", () => {
          console.log("✅ Email fetch complete");
        });
      });
    });
  });

  imap.once("error", (err) => {
    console.error("❌ IMAP error:", err.message);
  });

  imap.once("end", () => {
    console.log("IMAP connection ended");
  });

  imap.connect();

  return imap;
};

module.exports = {
  sendRFPEmail,
  startEmailListener,
};
