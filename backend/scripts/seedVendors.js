const pool = require("../config/database");

const seedVendors = async () => {
  const vendors = [
    {
      name: "Tech Solutions Inc",
      email: "contact@techsolutions.com",
      phone: "+1-555-0101",
      company: "Tech Solutions Inc",
      address: "123 Tech Street, Silicon Valley, CA 94025",
    },
    {
      name: "Office Supplies Pro",
      email: "sales@officesuppliespro.com",
      phone: "+1-555-0202",
      company: "Office Supplies Pro",
      address: "456 Business Ave, New York, NY 10001",
    },
    {
      name: "Global Equipment Ltd",
      email: "info@globalequipment.com",
      phone: "+1-555-0303",
      company: "Global Equipment Ltd",
      address: "789 Commerce Blvd, Austin, TX 78701",
    },
  ];

  try {
    console.log("Seeding vendors...");
    for (const vendor of vendors) {
      try {
        await pool.query(
          "INSERT INTO vendors (name, email, phone, company, address) VALUES (?, ?, ?, ?, ?)",
          [
            vendor.name,
            vendor.email,
            vendor.phone,
            vendor.company,
            vendor.address,
          ]
        );
        console.log(`✅ Added vendor: ${vendor.name}`);
      } catch (err) {
        if (err.code === "ER_DUP_ENTRY") {
          console.log(`⚠️  Vendor already exists: ${vendor.name}`);
        } else {
          throw err;
        }
      }
    }
    console.log("✅ Vendor seeding complete!");
  } catch (error) {
    console.error("❌ Error seeding vendors:", error);
  }
};

// Run if called directly
if (require.main === module) {
  seedVendors().then(() => {
    console.log("Done!");
    process.exit(0);
  });
}

module.exports = { seedVendors };
