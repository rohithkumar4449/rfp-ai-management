const OpenAI = require("openai");
require("dotenv").config();

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Convert natural language to structured RFP
const generateStructuredRFP = async (naturalLanguageInput) => {
  try {
    // Calculate default deadline (30 days from now)
    const defaultDeadline = new Date();
    defaultDeadline.setDate(defaultDeadline.getDate() + 30);
    const formattedDeadline = defaultDeadline.toISOString().split("T")[0]; // YYYY-MM-DD

    const prompt = `You are an RFP assistant. Convert the following natural language procurement request into a structured JSON format.

User Request: "${naturalLanguageInput}"

Return ONLY valid JSON with this exact structure:
{
  "title": "Brief title for the RFP",
  "description": "Detailed description",
  "requirements": {
    "items": ["list of specific items needed"],
    "specifications": ["technical specifications"],
    "quantity": "quantity needed"
  },
  "budget": numerical_value_only,
  "deadline": "YYYY-MM-DD format (use actual date, if not specified use ${formattedDeadline})",
  "deliveryTime": "delivery timeline",
  "paymentTerms": "payment terms",
  "warranty": "warranty requirements"
}

IMPORTANT: 
- For deadline, use an actual date in YYYY-MM-DD format (e.g., ${formattedDeadline})
- If no deadline is mentioned, use ${formattedDeadline} (30 days from today)
- All numeric values must be numbers, not strings
- Return ONLY the JSON, no additional text.`;

    const response = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.7,
      max_tokens: 1000,
    });

    const content = response.choices[0].message.content.trim();
    // Remove markdown code blocks if present
    const jsonContent = content
      .replace(/```json\n?/g, "")
      .replace(/```\n?/g, "");
    return JSON.parse(jsonContent);
  } catch (error) {
    console.error("AI RFP Generation Error:", error.message);
    throw new Error("Failed to generate structured RFP: " + error.message);
  }
};

// Parse vendor proposal from email
const parseVendorProposal = async (emailContent) => {
  try {
    const prompt = `You are analyzing a vendor's proposal email. Extract key information and return ONLY valid JSON.

Email Content:
"${emailContent}"

Return ONLY this JSON structure:
{
  "totalPrice": numerical_value_only,
  "deliveryTime": "delivery timeline from email",
  "warranty": "warranty terms from email",
  "paymentTerms": "payment terms from email",
  "items": ["list of items/products mentioned"],
  "additionalNotes": "any other important details"
}

If information is not found, use null. Make sure totalPrice is a number. Return ONLY the JSON.`;

    const response = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.3,
      max_tokens: 800,
    });

    const content = response.choices[0].message.content.trim();
    const jsonContent = content
      .replace(/```json\n?/g, "")
      .replace(/```\n?/g, "");
    return JSON.parse(jsonContent);
  } catch (error) {
    console.error("AI Proposal Parsing Error:", error.message);
    throw new Error("Failed to parse proposal: " + error.message);
  }
};

// Compare proposals and recommend best vendor
const compareProposalsAndRecommend = async (rfpData, proposals) => {
  try {
    const prompt = `You are a procurement expert. Analyze these vendor proposals and provide recommendations.

RFP Requirements:
${JSON.stringify(rfpData, null, 2)}

Vendor Proposals:
${JSON.stringify(proposals, null, 2)}

Evaluate each proposal on:
1. Price competitiveness (lower is better, but within quality)
2. Delivery time (faster is better, must meet deadline)
3. Warranty terms (longer/better is preferred)
4. Completeness of response
5. Payment terms alignment

Return ONLY valid JSON with this structure:
{
  "recommendations": [
    {
      "vendorId": vendor_id_number,
      "vendorName": "vendor name",
      "score": numerical_score_0_to_100,
      "strengths": ["list of strengths"],
      "weaknesses": ["list of weaknesses"],
      "summary": "brief evaluation summary"
    }
  ],
  "bestVendor": {
    "vendorId": vendor_id_number,
    "vendorName": "vendor name",
    "reason": "why this vendor is recommended"
  },
  "overallAnalysis": "overall comparison and insights"
}

Return ONLY the JSON, no additional text.`;

    const response = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.5,
      max_tokens: 1500,
    });

    const content = response.choices[0].message.content.trim();
    const jsonContent = content
      .replace(/```json\n?/g, "")
      .replace(/```\n?/g, "");
    return JSON.parse(jsonContent);
  } catch (error) {
    console.error("AI Comparison Error:", error.message);
    throw new Error("Failed to compare proposals: " + error.message);
  }
};

module.exports = {
  generateStructuredRFP,
  parseVendorProposal,
  compareProposalsAndRecommend,
};
