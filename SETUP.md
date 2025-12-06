# AI-Powered RFP Management System - Quick Setup Guide

## Quick Start (5 minutes)

### Step 1: Prerequisites Check

- [ ] Node.js installed (run `node -v` - should be v16+)
- [ ] MySQL installed and running (run `mysql -V`)
- [ ] OpenAI API key ready
- [ ] Gmail account with app password

### Step 2: Database Setup

```bash
# Open MySQL command line
mysql -u root -p

# Create database
CREATE DATABASE rfp_management;
exit;
```

### Step 3: Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Copy and edit .env file
copy .env.example .env
# Now edit backend/.env with your credentials:
# - DB_PASSWORD (your MySQL password)
# - OPENAI_API_KEY (your OpenAI key)
# - EMAIL_USER and EMAIL_PASSWORD (your Gmail and app password)
# - IMAP_USER and IMAP_PASSWORD (same as email credentials)

# Start backend server
npm start
```

You should see:

```
✅ Database connected successfully
✅ All tables created successfully
✅ Email listener connected
📬 Watching for new emails...
🚀 Server is running on port 5000
```

### Step 4: Frontend Setup

Open a NEW terminal window:

```bash
cd frontend

# Install dependencies
npm install

# Copy .env file (already configured)
copy .env.example .env

# Start React app
npm start
```

Browser will open at http://localhost:3000

### Step 5: Seed Test Data (Optional)

Open another terminal:

```bash
cd backend
node scripts/seedVendors.js
```

## 🎯 Test the System (Quick Demo)

1. **Create RFP**

   - Click "Create RFP" in navigation
   - Paste this example:

   ```
   I need to procure laptops and monitors for our new office.
   Budget is $50,000 total. Need delivery within 30 days.
   We need 20 laptops with 16GB RAM and 15 monitors 27-inch.
   Payment terms should be net 30, and we need at least 1 year warranty.
   ```

   - Click "Create RFP with AI"
   - Wait 5-10 seconds for AI to generate structured RFP

2. **Add Vendor**

   - Go to "Vendors"
   - Click "Add Vendor"
   - Add YOUR email address as a test vendor
   - Save

3. **Send RFP**

   - Go to "RFPs"
   - Click send icon next to your RFP
   - Select your test vendor
   - Click "Send RFP"
   - Check your email inbox

4. **Submit Proposal**

   - Reply to the RFP email with:

   ```
   We can provide 20 Dell laptops at $1,200 each and 15 monitors at $300 each.
   Total price: $28,500
   Delivery time: 20 days
   Warranty: 2 years
   Payment terms: Net 30
   ```

   - Wait 1-2 minutes for system to auto-detect and parse

5. **Compare Proposals**
   - Go to "RFPs"
   - Click compare icon
   - View AI analysis and recommendation

## 🔧 Troubleshooting

### Backend won't start

```bash
# Check if MySQL is running
mysql -u root -p

# Check if port 5000 is free
netstat -ano | findstr :5000
```

### Email not sending

- Verify Gmail 2FA is enabled
- Create app password: https://myaccount.google.com/apppasswords
- Enable IMAP in Gmail settings

### OpenAI errors

- Verify API key at: https://platform.openai.com/api-keys
- Check quota: https://platform.openai.com/usage

## 📧 Gmail Configuration

1. Enable 2-Factor Authentication:

   - Go to Google Account Security
   - Enable 2-Step Verification

2. Create App Password:

   - Google Account → Security → 2-Step Verification
   - Scroll to "App passwords"
   - Select "Mail" and "Windows Computer"
   - Copy 16-character password
   - Use this in EMAIL_PASSWORD and IMAP_PASSWORD

3. Enable IMAP:
   - Gmail Settings → Forwarding and POP/IMAP
   - Enable IMAP
   - Save

## 🎥 Demo Video Checklist

Record a 5-10 minute video showing:

- [ ] Creating RFP from natural language
- [ ] Viewing structured RFP output
- [ ] Adding vendors
- [ ] Sending RFP via email (show email received)
- [ ] Submitting/receiving proposal (auto-parsing)
- [ ] Comparing proposals with AI recommendations
- [ ] Quick code walkthrough (backend/services/aiService.js, emailService.js)

## 📝 Important Notes

- **First run**: Database tables are created automatically
- **Email delay**: IMAP checks for new emails every ~60 seconds
- **API costs**: OpenAI charges per token (~$0.002 per request with GPT-3.5-turbo)
- **Test mode**: Use your own email to test the full workflow

## 🚀 Production Deployment Notes

Not covered in this assignment, but for production:

- Use environment-specific .env files
- Add authentication/authorization
- Use message queue for email processing (RabbitMQ, Redis)
- Deploy backend to Heroku/AWS/DigitalOcean
- Deploy frontend to Vercel/Netlify
- Use managed database (AWS RDS, PlanetScale)
- Add monitoring (Sentry, LogRocket)

## ✅ You're Done!

If everything works:

- Backend running on http://localhost:5000
- Frontend running on http://localhost:3000
- Database connected
- Email listener active
- Ready to create RFPs!

Need help? Check the main README.md for detailed documentation.
