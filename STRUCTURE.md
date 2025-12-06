# 📁 Complete Project Structure

```
rpf/
│
├── 📄 README.md                    # Main documentation (600+ lines)
├── 📄 SETUP.md                     # Quick setup guide
├── 📄 DEMO.md                      # Demo walkthrough
├── 📄 API-TESTING.md               # API testing examples
├── 📄 ARCHITECTURE.md              # System design docs
├── 📄 PROJECT-SUMMARY.md           # Project overview
├── 📄 STRUCTURE.md                 # This file
├── 📜 setup.ps1                    # PowerShell setup script
│
├── 📂 backend/                     # Node.js/Express server
│   │
│   ├── 📂 config/
│   │   ├── 📄 database.js         # MySQL connection pool
│   │   └── 📄 schema.js           # Database table creation
│   │
│   ├── 📂 controllers/
│   │   ├── 📄 rfpController.js    # RFP CRUD operations
│   │   ├── 📄 vendorController.js # Vendor management
│   │   └── 📄 proposalController.js # Proposal & comparison logic
│   │
│   ├── 📂 routes/
│   │   ├── 📄 rfpRoutes.js        # RFP API routes
│   │   ├── 📄 vendorRoutes.js     # Vendor API routes
│   │   └── 📄 proposalRoutes.js   # Proposal API routes
│   │
│   ├── 📂 services/
│   │   ├── 📄 aiService.js        # OpenAI GPT-3.5 integration
│   │   └── 📄 emailService.js     # SMTP send + IMAP receive
│   │
│   ├── 📂 scripts/
│   │   └── 📄 seedVendors.js      # Test data generator
│   │
│   ├── 📄 server.js                # Express app entry point
│   ├── 📄 package.json             # Backend dependencies
│   ├── 📄 .env.example             # Environment variables template
│   ├── 📄 .gitignore               # Git ignore rules
│   └── 📂 node_modules/            # (created after npm install)
│
└── 📂 frontend/                    # React application
    │
    ├── 📂 public/
    │   ├── 📄 index.html           # HTML template
    │   ├── 📄 manifest.json        # PWA manifest
    │   └── 📄 robots.txt           # SEO robots file
    │
    ├── 📂 src/
    │   │
    │   ├── 📂 pages/
    │   │   ├── 📄 Home.js          # Landing page
    │   │   ├── 📄 CreateRFP.js     # Natural language RFP creation
    │   │   ├── 📄 RFPList.js       # RFP management table
    │   │   ├── 📄 VendorManagement.js # Vendor CRUD interface
    │   │   ├── 📄 SendRFP.js       # Send RFP to vendors
    │   │   └── 📄 ProposalComparison.js # AI comparison display
    │   │
    │   ├── 📂 services/
    │   │   └── 📄 api.js           # Axios API client
    │   │
    │   ├── 📄 App.js               # Main app with routing
    │   ├── 📄 App.css              # App styles
    │   ├── 📄 index.js             # React entry point
    │   ├── 📄 index.css            # Global styles
    │   ├── 📄 setupTests.js        # Test configuration
    │   ├── 📄 reportWebVitals.js   # Performance monitoring
    │   └── 📄 App.test.js          # Test file
    │
    ├── 📄 package.json              # Frontend dependencies
    ├── 📄 .env.example              # Environment variables
    ├── 📄 .gitignore                # Git ignore rules
    ├── 📄 README.md                 # React README
    └── 📂 node_modules/             # (created after npm install)
```

---

## 📊 File Count Summary

### Backend

- **Controllers**: 3 files
- **Routes**: 3 files
- **Services**: 2 files
- **Config**: 2 files
- **Scripts**: 1 file
- **Configuration**: 3 files (server.js, package.json, .env.example)
- **Total**: 14 files

### Frontend

- **Pages**: 6 files
- **Services**: 1 file
- **App files**: 6 files (App.js, index.js, etc.)
- **Public**: 3 files
- **Configuration**: 3 files (package.json, .env.example, etc.)
- **Total**: 19 files

### Documentation

- **Guides**: 6 markdown files
- **Scripts**: 1 PowerShell file
- **Total**: 7 files

### Grand Total

**40+ files** across backend, frontend, and documentation

---

## 📝 Key File Descriptions

### Backend Core Files

#### `server.js` (Entry Point)

```javascript
// Main responsibilities:
- Express app initialization
- Middleware setup (CORS, JSON parser)
- Route registration
- Database table creation
- Email listener startup
- Server listening on port 5000
```

#### `services/aiService.js` (AI Integration)

```javascript
// 3 Main Functions:
1. generateStructuredRFP() - Natural language → Structured RFP
2. parseVendorProposal() - Email text → Structured data
3. compareProposalsAndRecommend() - Analysis + Best vendor
```

#### `services/emailService.js` (Email Handling)

```javascript
// 2 Main Functions:
1. sendRFPEmail() - SMTP email sending via Nodemailer
2. startEmailListener() - IMAP inbox monitoring
```

#### `controllers/proposalController.js` (Complex Logic)

```javascript
// 4 Main Functions:
1. sendRFP() - Email RFP to selected vendors
2. createProposal() - Manual proposal creation
3. getProposalsByRFP() - Fetch all proposals
4. compareProposals() - AI-powered comparison
5. processIncomingEmail() - Background email processing
```

### Frontend Core Files

#### `App.js` (Main Component)

```javascript
// Responsibilities:
- React Router setup
- Navigation bar
- Theme provider (Material-UI)
- Route definitions (6 pages)
```

#### `services/api.js` (API Client)

```javascript
// 10 API Methods:
-createRFP() -
  getAllRFPs() -
  createVendor() -
  getAllVendors() -
  sendRFPToVendors() -
  compareProposals();
// ... and more
```

#### `pages/ProposalComparison.js` (Complex UI)

```javascript
// Features:
- AI recommendation card
- Proposals comparison table
- Detailed evaluation cards
- Scoring visualization
- Strengths/weaknesses display
```

---

## 🗄️ Database Tables

Created automatically by `backend/config/schema.js`:

### 1. `vendors`

```sql
id, name, email, phone, company, address, created_at
```

### 2. `rfps`

```sql
id, title, description, requirements (JSON), budget,
deadline, status, created_at
```

### 3. `rfp_vendors` (Junction Table)

```sql
id, rfp_id (FK), vendor_id (FK), sent_at
```

### 4. `proposals`

```sql
id, rfp_id (FK), vendor_id (FK), content, parsed_data (JSON),
total_price, delivery_time, warranty, payment_terms,
ai_score, ai_summary, received_at
```

---

## 🔌 API Endpoints Map

### RFPs

```
POST   /api/rfps/create          → rfpController.createRFP
GET    /api/rfps                 → rfpController.getAllRFPs
GET    /api/rfps/:id             → rfpController.getRFPById
DELETE /api/rfps/:id             → rfpController.deleteRFP
```

### Vendors

```
POST   /api/vendors              → vendorController.createVendor
GET    /api/vendors              → vendorController.getAllVendors
GET    /api/vendors/:id          → vendorController.getVendorById
PUT    /api/vendors/:id          → vendorController.updateVendor
DELETE /api/vendors/:id          → vendorController.deleteVendor
```

### Proposals

```
POST   /api/proposals/send-rfp   → proposalController.sendRFP
POST   /api/proposals/create     → proposalController.createProposal
GET    /api/proposals/rfp/:rfpId → proposalController.getProposalsByRFP
GET    /api/proposals/compare/:rfpId → proposalController.compareProposals
```

---

## 🎨 Frontend Routes

```
/                     → Home.js
/create-rfp           → CreateRFP.js
/rfps                 → RFPList.js
/vendors              → VendorManagement.js
/send-rfp/:rfpId      → SendRFP.js
/compare/:rfpId       → ProposalComparison.js
```

---

## 📦 Dependencies

### Backend (package.json)

```json
{
  "express": "^4.18.2", // Web framework
  "mysql2": "^3.6.5", // MySQL driver
  "cors": "^2.8.5", // Cross-origin requests
  "dotenv": "^16.3.1", // Environment variables
  "openai": "^4.20.1", // OpenAI API client
  "nodemailer": "^6.9.7", // Email sending
  "imap": "^0.8.19", // Email receiving
  "mailparser": "^3.6.5", // Email parsing
  "uuid": "^9.0.1" // Unique IDs
}
```

### Frontend (package.json)

```json
{
  "react": "^19.2.1", // UI library
  "react-dom": "^19.2.1", // React DOM
  "react-router-dom": "^6.20.0", // Routing
  "@mui/material": "^5.15.0", // Material-UI components
  "@mui/icons-material": "^5.15.0", // Material icons
  "@emotion/react": "^11.11.1", // Styling (MUI dependency)
  "@emotion/styled": "^11.11.0", // Styled components
  "axios": "^1.6.2" // HTTP client
}
```

---

## 🔐 Environment Variables

### Backend `.env`

```
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=rfp_management
OPENAI_API_KEY=sk-...
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your@gmail.com
EMAIL_PASSWORD=app_password
IMAP_HOST=imap.gmail.com
IMAP_PORT=993
IMAP_USER=your@gmail.com
IMAP_PASSWORD=app_password
```

### Frontend `.env`

```
REACT_APP_API_URL=http://localhost:5000/api
```

---

## 🚦 Application Flow

```
User Opens Browser (localhost:3000)
         ↓
    React App Loads
         ↓
    User Navigates to "Create RFP"
         ↓
    Enters Natural Language
         ↓
    Frontend: api.createRFP()
         ↓
    Backend: POST /api/rfps/create
         ↓
    Controller: rfpController.createRFP()
         ↓
    Service: aiService.generateStructuredRFP()
         ↓
    External: OpenAI API Call
         ↓
    Database: INSERT INTO rfps
         ↓
    Response: Structured RFP JSON
         ↓
    Frontend: Display Structured RFP
```

---

## 🎯 What Each File Does

### Configuration Files

- `database.js` → Creates MySQL connection pool
- `schema.js` → Creates database tables on startup
- `.env.example` → Template for required environment variables

### Controller Files

- `rfpController.js` → Handles RFP CRUD operations
- `vendorController.js` → Handles vendor CRUD operations
- `proposalController.js` → Handles email sending, receiving, and comparison

### Service Files

- `aiService.js` → All OpenAI API interactions
- `emailService.js` → All email sending/receiving logic

### Route Files

- `rfpRoutes.js` → Maps RFP endpoints to controller functions
- `vendorRoutes.js` → Maps vendor endpoints to controller functions
- `proposalRoutes.js` → Maps proposal endpoints to controller functions

### Frontend Pages

- `Home.js` → Landing page with feature cards
- `CreateRFP.js` → Natural language input form
- `RFPList.js` → Table of all RFPs with actions
- `VendorManagement.js` → Vendor CRUD interface
- `SendRFP.js` → Multi-select vendors and send
- `ProposalComparison.js` → AI-powered comparison display

---

## 📚 Documentation Files Purpose

| File               | Lines | Purpose                        |
| ------------------ | ----- | ------------------------------ |
| README.md          | 600+  | Complete project documentation |
| SETUP.md           | 200+  | Quick setup instructions       |
| DEMO.md            | 300+  | Demo walkthrough guide         |
| API-TESTING.md     | 200+  | API testing examples           |
| ARCHITECTURE.md    | 400+  | System design documentation    |
| PROJECT-SUMMARY.md | 300+  | Project overview               |
| STRUCTURE.md       | 200+  | This file - project structure  |

---

## ✅ File Completion Status

### Backend

- [x] All controllers implemented
- [x] All routes configured
- [x] All services functional
- [x] Database schema complete
- [x] Email integration working
- [x] AI integration complete

### Frontend

- [x] All pages created
- [x] All components styled
- [x] API integration complete
- [x] Routing configured
- [x] Material-UI implemented
- [x] Responsive design

### Documentation

- [x] README complete
- [x] Setup guide written
- [x] Demo guide created
- [x] API docs provided
- [x] Architecture documented
- [x] Summary created

---

## 🔍 How to Navigate the Project

### Want to understand the backend?

1. Start with `server.js` - Entry point
2. Look at `routes/` - See all endpoints
3. Check `controllers/` - See business logic
4. Review `services/` - See AI and email integration

### Want to understand the frontend?

1. Start with `App.js` - Main component
2. Look at `pages/` - See all UI pages
3. Check `services/api.js` - See API calls

### Want to understand AI integration?

1. Read `backend/services/aiService.js`
2. See 3 main functions with prompts

### Want to understand email flow?

1. Read `backend/services/emailService.js`
2. See SMTP send and IMAP receive

### Want to setup quickly?

1. Read `SETUP.md`
2. Run `setup.ps1`
3. Follow instructions

---

This structure is designed for clarity, maintainability, and scalability. Each component has a single responsibility and clear boundaries.
