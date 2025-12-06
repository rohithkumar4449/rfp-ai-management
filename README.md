# AI-Powered RFP Management System

A full-stack web application that streamlines the Request for Proposal (RFP) procurement process using AI. The system automates RFP creation, vendor management, email communication, proposal parsing, and AI-powered comparison to help procurement managers make data-driven decisions.

## 🎯 Problem Statement

Traditional RFP processes are:

- **Slow and error-prone**: Manual data entry and comparison
- **Unstructured**: Emails, PDFs, and inconsistent formats
- **Repetitive**: Similar RFPs require the same manual work

This system solves these problems by using AI to:

1. Convert natural language into structured RFPs
2. Automatically parse vendor email responses
3. Compare proposals and recommend the best vendor

## 🌟 Key Features

### 1. **AI-Powered RFP Creation**

- Describe procurement needs in natural language (chat-like interface)
- AI converts description into structured RFP format
- Automatic extraction of budget, timeline, specifications, and requirements

### 2. **Vendor Management**

- Store vendor contact information (name, email, company, phone)
- Easy vendor selection for RFP distribution
- Vendor database management (add, edit, delete)

### 3. **Email Integration**

- **Send**: Automatically email RFPs to selected vendors via SMTP
- **Receive**: IMAP listener automatically detects vendor responses
- **Parse**: AI extracts key details from vendor email responses (price, terms, delivery time, warranty)

### 4. **AI-Powered Proposal Comparison**

- Side-by-side comparison of all vendor proposals
- AI scoring (0-100) based on multiple criteria
- Automatic recommendation with detailed reasoning
- Strengths and weaknesses analysis for each vendor

## 🛠️ Tech Stack

### Frontend

- **React** (v19.2.1) - UI framework
- **Material-UI** (v5.15.0) - Component library and design system
- **React Router** (v6.20.0) - Client-side routing
- **Axios** (v1.6.2) - HTTP client for API calls

### Backend

- **Node.js** with **Express.js** (v4.18.2) - REST API server
- **MySQL** (v2 with mysql2 driver v3.6.5) - Relational database
- **OpenAI API** (v4.20.1) - GPT-3.5-turbo for AI features
- **Nodemailer** (v6.9.7) - SMTP email sending
- **node-imap** (v0.8.19) - IMAP email receiving
- **mailparser** (v3.6.5) - Email parsing

### AI Integration

- **OpenAI GPT-3.5-turbo** for:
  - Natural language to structured RFP conversion
  - Vendor proposal parsing from email text
  - Multi-criteria proposal comparison and recommendation

## 📋 Prerequisites

Before you begin, ensure you have:

1. **Node.js** (v16 or higher) - [Download](https://nodejs.org/)
2. **MySQL** (v8.0 or higher) - [Download](https://dev.mysql.com/downloads/)
3. **OpenAI API Key** - [Get one here](https://platform.openai.com/api-keys)
4. **Email Account** (Gmail recommended) with:
   - SMTP access enabled
   - IMAP access enabled
   - App-specific password (for Gmail: [Create app password](https://support.google.com/accounts/answer/185833))

## 🚀 Installation & Setup

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd rpf
```

### 2. Setup MySQL Database

```bash
# Login to MySQL
mysql -u root -p

# Create database
CREATE DATABASE rfp_management;
exit;
```

### 3. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create .env file from example
copy .env.example .env
```

**Edit `backend/.env` with your credentials:**

```env
# Server
PORT=5000

# Database
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=rfp_management

# OpenAI
OPENAI_API_KEY=sk-your-openai-api-key-here

# Email (SMTP for sending)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_app_specific_password

# Email (IMAP for receiving)
IMAP_HOST=imap.gmail.com
IMAP_PORT=993
IMAP_USER=your_email@gmail.com
IMAP_PASSWORD=your_app_specific_password
```

**Start the backend server:**

```bash
npm start
# Or for development with auto-reload:
npm run dev
```

The server will:

- Create database tables automatically
- Start listening on `http://localhost:5000`
- Start IMAP email listener for incoming proposals

### 4. Frontend Setup

```bash
cd ../frontend

# Install dependencies
npm install

# Create .env file
copy .env.example .env
```

**Edit `frontend/.env`:**

```env
REACT_APP_API_URL=http://localhost:5000/api
```

**Start the React development server:**

```bash
npm start
```

The app will open at `http://localhost:3000`

## 📧 Email Configuration

### Gmail Setup (Recommended)

1. **Enable 2-Factor Authentication** on your Gmail account
2. **Create App Password**:
   - Go to [Google Account Security](https://myaccount.google.com/security)
   - Select "2-Step Verification" → "App passwords"
   - Generate password for "Mail" app
   - Copy the 16-character password
3. **Enable IMAP**:
   - Gmail Settings → Forwarding and POP/IMAP
   - Enable IMAP access
4. Use this app password in both `EMAIL_PASSWORD` and `IMAP_PASSWORD` in `.env`

### Testing Email

Send a test RFP:

1. Add a vendor with your own email
2. Create an RFP
3. Send it to yourself
4. Reply to the email with proposal details
5. System will automatically parse and save your response

## 📖 API Documentation

### Base URL

```
http://localhost:5000/api
```

### RFP Endpoints

#### Create RFP (with AI)

```http
POST /api/rfps/create
Content-Type: application/json

{
  "naturalLanguageInput": "I need to procure laptops and monitors for our new office. Budget is $50,000 total. Need delivery within 30 days. We need 20 laptops with 16GB RAM and 15 monitors 27-inch. Payment terms should be net 30, and we need at least 1 year warranty."
}

Response 201:
{
  "message": "RFP created successfully",
  "rfp": {
    "id": 1,
    "title": "Office Equipment Procurement",
    "description": "Procurement of laptops and monitors",
    "requirements": {
      "items": ["20 laptops", "15 monitors"],
      "specifications": ["16GB RAM laptops", "27-inch monitors"]
    },
    "budget": 50000,
    "deadline": "2025-01-03",
    "status": "draft"
  }
}
```

#### Get All RFPs

```http
GET /api/rfps

Response 200:
{
  "rfps": [...]
}
```

#### Get RFP by ID

```http
GET /api/rfps/:id

Response 200:
{
  "rfp": {...}
}
```

#### Delete RFP

```http
DELETE /api/rfps/:id

Response 200:
{
  "message": "RFP deleted successfully"
}
```

### Vendor Endpoints

#### Create Vendor

```http
POST /api/vendors
Content-Type: application/json

{
  "name": "Tech Supplies Inc",
  "email": "vendor@techsupplies.com",
  "phone": "+1-555-0123",
  "company": "Tech Supplies Inc",
  "address": "123 Tech Street, Silicon Valley, CA"
}

Response 201:
{
  "message": "Vendor created successfully",
  "vendor": {...}
}
```

#### Get All Vendors

```http
GET /api/vendors

Response 200:
{
  "vendors": [...]
}
```

#### Update Vendor

```http
PUT /api/vendors/:id
Content-Type: application/json

{
  "name": "Updated Name",
  "email": "new@email.com",
  ...
}
```

#### Delete Vendor

```http
DELETE /api/vendors/:id
```

### Proposal Endpoints

#### Send RFP to Vendors

```http
POST /api/proposals/send-rfp
Content-Type: application/json

{
  "rfpId": 1,
  "vendorIds": [1, 2, 3]
}

Response 200:
{
  "message": "RFP sent to vendors",
  "results": [
    { "vendorId": 1, "status": "sent", "email": "vendor1@example.com" },
    { "vendorId": 2, "status": "sent", "email": "vendor2@example.com" }
  ]
}
```

#### Create Proposal Manually (for testing)

```http
POST /api/proposals/create
Content-Type: application/json

{
  "rfpId": 1,
  "vendorId": 2,
  "content": "We can provide 20 Dell laptops with 16GB RAM at $800 each and 15 27-inch monitors at $300 each. Total: $20,500. Delivery in 20 days. 2-year warranty. Net 30 payment terms."
}

Response 201:
{
  "message": "Proposal created successfully",
  "proposal": {
    "id": 1,
    "parsedData": {
      "totalPrice": 20500,
      "deliveryTime": "20 days",
      "warranty": "2-year",
      "paymentTerms": "Net 30"
    }
  }
}
```

#### Get Proposals for RFP

```http
GET /api/proposals/rfp/:rfpId

Response 200:
{
  "proposals": [...]
}
```

#### Compare Proposals (AI-powered)

```http
GET /api/proposals/compare/:rfpId

Response 200:
{
  "rfp": {...},
  "proposals": [...],
  "comparison": {
    "recommendations": [
      {
        "vendorId": 2,
        "vendorName": "Tech Supplies Inc",
        "score": 85,
        "strengths": ["Competitive pricing", "Fast delivery"],
        "weaknesses": ["Standard warranty"],
        "summary": "Best overall value..."
      }
    ],
    "bestVendor": {
      "vendorId": 2,
      "vendorName": "Tech Supplies Inc",
      "reason": "Offers best combination of price and delivery time..."
    },
    "overallAnalysis": "..."
  }
}
```

## 🎬 Usage Workflow

### Step 1: Create an RFP

1. Navigate to "Create RFP" page
2. Enter natural language description (example provided on page)
3. Click "Create RFP with AI"
4. AI generates structured RFP automatically

### Step 2: Manage Vendors

1. Go to "Vendors" page
2. Click "Add Vendor"
3. Fill in vendor details (name, email, company, phone)
4. Save vendor

### Step 3: Send RFP to Vendors

1. Go to "RFPs" page
2. Click the "Send" icon next to your RFP
3. Select vendors to receive the RFP
4. Click "Send RFP to X Vendor(s)"
5. System emails RFP to all selected vendors

### Step 4: Receive & Parse Proposals

- Vendors reply to the RFP email
- IMAP listener detects incoming emails automatically
- AI parses email content and extracts:
  - Total price
  - Delivery time
  - Warranty terms
  - Payment terms
- Proposal saved to database

### Step 5: Compare & Decide

1. Go to "RFPs" page
2. Click "Compare" icon next to your RFP
3. View AI-powered comparison:
   - Vendor rankings with scores
   - Best vendor recommendation
   - Detailed strengths/weaknesses
   - Side-by-side table comparison

## 🤖 AI Tools Usage

### Tools Used During Development

1. **GitHub Copilot** (Primary)

   - Used for: Code generation, boilerplate creation, API endpoint scaffolding
   - Impact: Significantly accelerated development of repetitive CRUD operations
   - Example: Generated Material-UI component structures and Express route handlers

2. **ChatGPT** (GPT-4)

   - Used for: Architecture decisions, prompt engineering for OpenAI integration
   - Impact: Helped design optimal database schema and AI prompt structures
   - Notable prompts:
     - "Design a MySQL schema for RFP management with vendors and proposals"
     - "Create a system prompt to parse vendor proposals from email text"

3. **Claude** (via Cursor)
   - Used for: Code review, debugging complex async operations
   - Impact: Helped fix IMAP email listener issues and async/await patterns

### What I Learned

- AI code assistants excel at boilerplate and standard patterns
- Human oversight crucial for business logic and architecture decisions
- Prompt engineering for OpenAI API required iteration and testing
- AI tools saved ~40% development time on repetitive tasks

## 🎯 Design Decisions & Assumptions

### Key Design Decisions

1. **Single-User System**

   - No authentication/authorization implemented
   - Focused on core RFP workflow functionality
   - Easy to add multi-user support later

2. **MySQL for Data Storage**

   - Structured data fits relational model well
   - Foreign keys ensure referential integrity
   - JSON columns for flexible requirements storage

3. **OpenAI GPT-3.5-turbo**

   - Cost-effective for parsing tasks
   - Sufficient accuracy for structured data extraction
   - Could upgrade to GPT-4 for better analysis

4. **Email as Communication Channel**

   - Real-world RFP processes use email
   - SMTP/IMAP are standard protocols
   - Automatic parsing reduces manual work

5. **Material-UI for Frontend**
   - Professional, consistent design system
   - Responsive out-of-the-box
   - Rich component library

### Assumptions

1. **Email Format**

   - Vendors reply with plain text (AI can parse HTML too)
   - Proposals contain key terms: price, delivery, warranty, payment

2. **Vendor Identification**

   - Vendors reply from email address in database
   - Latest RFP sent to vendor is assumed for incoming emails

3. **Proposal Completeness**

   - AI extracts available information
   - Missing fields marked as null/N/A

4. **Scoring Criteria**
   - Price, delivery time, warranty, and completeness
   - Equal weighting (could be customized per RFP)

## 📁 Project Structure

```
rpf/
├── backend/
│   ├── config/
│   │   ├── database.js          # MySQL connection pool
│   │   └── schema.js             # Database table creation
│   ├── controllers/
│   │   ├── rfpController.js      # RFP CRUD operations
│   │   ├── vendorController.js   # Vendor management
│   │   └── proposalController.js # Proposal & email handling
│   ├── routes/
│   │   ├── rfpRoutes.js          # RFP API routes
│   │   ├── vendorRoutes.js       # Vendor API routes
│   │   └── proposalRoutes.js     # Proposal API routes
│   ├── services/
│   │   ├── aiService.js          # OpenAI integration
│   │   └── emailService.js       # Nodemailer & IMAP
│   ├── .env.example
│   ├── package.json
│   └── server.js                 # Express app entry point
│
└── frontend/
    ├── public/
    ├── src/
    │   ├── pages/
    │   │   ├── Home.js                    # Landing page
    │   │   ├── CreateRFP.js               # AI RFP creation
    │   │   ├── RFPList.js                 # RFP management
    │   │   ├── VendorManagement.js        # Vendor CRUD
    │   │   ├── SendRFP.js                 # Select & send to vendors
    │   │   └── ProposalComparison.js      # AI comparison view
    │   ├── services/
    │   │   └── api.js                     # Axios API client
    │   ├── App.js                         # Main app with routing
    │   └── index.js                       # React entry point
    ├── .env.example
    └── package.json
```

## 🚧 Known Limitations & Future Enhancements

### Current Limitations

1. **Email Listener Delay**

   - IMAP polling may have slight delay (~1-2 minutes)
   - Consider webhooks for real-time processing

2. **No File Attachments**

   - Currently parses only email body text
   - Future: Parse PDF/Excel attachments

3. **Single Concurrent RFP**

   - Email matching assumes latest RFP per vendor
   - Future: Add RFP reference ID in email subject

4. **Basic Error Handling**
   - Network failures could be handled more gracefully
   - Add retry mechanisms and queues

### Future Enhancements

- [ ] User authentication (JWT)
- [ ] Multi-tenant support
- [ ] PDF RFP generation
- [ ] Excel export for comparisons
- [ ] Email templates customization
- [ ] Advanced filtering and search
- [ ] Notification system (WebSocket)
- [ ] Proposal status tracking
- [ ] Historical analytics dashboard
- [ ] Integration with procurement systems (SAP, Oracle)

## 🐛 Troubleshooting

### Database Connection Issues

```bash
# Check MySQL is running
mysql -u root -p

# Verify credentials in backend/.env
DB_USER=root
DB_PASSWORD=your_password
```

### Email Not Sending

```bash
# Test SMTP credentials
# Gmail: Ensure 2FA enabled and app password created
# Check EMAIL_HOST, EMAIL_PORT, EMAIL_USER, EMAIL_PASSWORD in .env
```

### Email Not Receiving

```bash
# Verify IMAP is enabled in email settings
# Check firewall allows port 993
# Ensure IMAP_USER and IMAP_PASSWORD are correct
```

### OpenAI API Errors

```bash
# Verify API key is valid
# Check quota: https://platform.openai.com/usage
# Ensure OPENAI_API_KEY in .env is correct
```

### Port Already in Use

```bash
# Backend (port 5000)
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Frontend (port 3000)
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

## 📝 Testing the System

### Quick Test Scenario

1. **Create RFP**

   - Input: "Need 10 laptops, budget $15,000, delivery in 2 weeks, 1-year warranty"
   - Verify structured output

2. **Add Vendors**

   - Add 2-3 vendors (use your own email for testing)

3. **Send RFP**

   - Send to yourself
   - Check email received

4. **Submit Proposals**

   - Reply to RFP email with:
     ```
     We can provide 10 Dell Latitude laptops at $1,200 each.
     Total: $12,000
     Delivery: 10 days
     Warranty: 2 years
     Payment: Net 30
     ```
   - Wait 1-2 minutes for IMAP to detect
   - OR use "Create Proposal" API endpoint

5. **Compare**
   - View comparison page
   - Verify AI scoring and recommendation

## 📄 License

MIT License - Feel free to use for learning and projects

## 👤 Author

SDE Assignment Submission - AI-Powered RFP Management System

## 🙏 Acknowledgments

- OpenAI for GPT API
- Material-UI team for excellent React components
- Node.js and Express.js communities

---

**Demo Video**: [Link to Loom/Google Drive video]

**Questions?** Check the troubleshooting section or review API documentation above.
