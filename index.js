// Import required modules
import express, { response } from 'express';
import bodyParser from 'body-parser';
import axios from 'axios';

const app = express();
const port = 3000;

// Gemini API configuration
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI("AIzaSyDKheRUx1p7gmwmSIeqqiCItr-pTIcti3s");
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

// Middleware to parse JSON data
app.use(bodyParser.json());

// Serve static files (like HTML, CSS, JS) from the "public" directory
app.use(express.static('public'));

// Few-shot examples for prompt creation
const examples = [
  {
    query: "What is Paysetra?",
    response: "Paysetra (powered by Datasoft Solutions) is an intelligent accounts receivable automation platform for B2B, helping businesses accelerate payments, create exceptional customer experiences, synchronize with accounting systems, consolidate real-time data, and maintain smooth customer payment journeys."
  },
  {
    query: "How do I sign up for a Paysetra account?",
    response: "Go to Paysetra's website and click 'Get Started.' Provide your personal and business details. Paysetra’s team will contact you through the merchant application process. Once approved (in 1-5 days), payment methods like credit/debit cards, ACH, digital currency, or forex will be enabled. Then you can log in to your Merchant Portal. You can also start in Test or Demo Mode to practice invoicing and simulate payments."
  },
  {
    query: "What are the benefits of using Paysetra?",
    response: "Paysetra boosts cash flow and business productivity through its customer portal, automated messaging, in-country payment methods, and real-time synchronization with accounting systems."
  },
  {
    query: "How do I log in and start using Paysetra?",
    response: "To start using Paysetra, log in with the email and password you used during sign-up. If Two-Factor Authentication is enabled, complete that step next. After logging in, you'll be directed to your main dashboard. Initial setup includes creating profiles and teams, setting up an email profile, configuring invoice templates, taxes, and integrations."
  },
  {
    query: "What does the Paysetra dashboard show?",
    response: "The dashboard gives a real-time view of accounts receivable with widgets like Projected Cash Receipts, Action Items, Collections, A/R Aging, Paid, Top Debtors, Outstanding Invoices, and Team Activities. You can customize it by toggling widgets, reordering them, then saving and refreshing."
  },
  {
    query: "How do I enable Dark Mode in Paysetra?",
    response: "To enable Dark Mode, go to your Profile section, find and click the Dark Mode toggle—it switches the interface to a dark theme which reduces eye strain and improves visual comfort in low-light environments."
  },
  {
    query: "What can I do in profile settings in Paysetra?",
    response: "In Profile Settings, you can update contact details and profile picture, change your password, and enable Two-Factor Authentication (2FA). To do this, go to the Profile menu, click Edit, make changes, and press Save. For 2FA, choose your authenticator method, scan with QR code, verify code, and save."
  },
  {
    query: "What are Company Settings in Paysetra?",
    response: "The Company Settings is the master control center for your organization. Here, you can manage profiles, teams, billing centres, customize invoicing appearance, taxes, automation, enhance security, and configure the customer portal."
  },
  {
    query: "What is Business Settings used for in Paysetra?",
    response: "In Business Settings, you configure your business profile, manage teams and users, optimize your email communications, oversee billing centres, and tailor customer support options."
  },
  {
    query: "What is the Profile section under Business Settings?",
    response: "The Profile section under Business Settings is your company’s contact card. You can add business details and enable clients to pay in their local currency, ensuring transparency and better customer communication."
  },
  {
    query: "Why should I set up Teams in Paysetra?",
    response: "Teams allow you to group users together for easier management and collaboration. The Teams module includes sub-sections like Teams, Users, Module Permissions, and Billing Centres to optimize onboarding and organization."
  },
  {
    query: "Who can access Paysetra as Users?",
    response: "Users are individuals with credentials to sign in to the Paysetra Merchant Portal. Typically, there are two user types: Super Admin and Standard User, each with appropriate access levels."
  },
  {
    query: "How do Email settings help in Paysetra?",
    response: "Email Settings let you configure a single outgoing email address to send notifications and essential documents to customers and merchants, enabling real-time updates and streamlined communication."
  },
  {
    query: "What is SMS Provider in Paysetra?",
    response: "The SMS Provider option allows you to automate messaging workflows—sending reminders, alerts, and updates via SMS, email, or in-app notifications to enhance customer interaction."
  },
  {
    query: "What are Billing Centres in Paysetra?",
    response: "Billing Centres help you group customers and their invoices, assign them to specific merchant users, and improve invoice accuracy, accountability, and financial management."
  },
  {
    query: "What does AvaTax integration do in Paysetra?",
    response: "AvaTax integration automatically calculates accurate real-time sales tax for invoices, items, recurring invoices, credit notes, or payment links—and lets you track its activity via AvaTax logs."
  },
  {
    query: "What are Advanced Options in Paysetra?",
    response: "Advanced Options allow you to toggle optional features like real-time currency conversion and AvaTax on or off, tailored to your invoicing and payment needs."
  },
  {
    query: "What can I do in General Settings of Paysetra?",
    response: "General Settings let you customize features like selecting between Normal or Simple Invoice modes, applying credit notes to invoices, and managing dispute reason categories."
  }
];

// Function to create a prompt with few-shot examples
function createPrompt(fewShotExamples, userQuery) {
   // let prompt = "You are the AI assistant for Paysetra, a fintech platform that provides secure and seamless payment solutions for businesses and individuals. Answer the following query as asked by a user:\n\n";
let prompt = "You are the AI assistant for Paysetra, a fintech platform that provides secure and seamless payment solutions for businesses and individuals. Answer the following query clearly and helpfully:\n\n";

    // Add few-shot examples to the prompt
    fewShotExamples.forEach(example => {
        prompt += `query: ${example.query}\nresponse: ${example.response}\n\n`;
    });

    // Add the user's query
    prompt += `query: ${userQuery}\nresponse:`;

    return prompt;
}

// Route to handle chatbot messages
app.post('/chat', async (req, res) => {
    const userMessage = req.body.message;

    try {
        // Create the prompt
        const prompt = createPrompt(examples, userMessage);

        // Make API call to Gemini
        const response = await model.generateContent(prompt);

        // Check if candidates exist and extract text
        if (response.response.candidates && response.response.candidates[0]) {
            const candidate = response.response.candidates[0];

            // Ensure that content.parts exists and is an array
            if (candidate.content && Array.isArray(candidate.content.parts) && candidate.content.parts[0]) {
                // Extract the text from the first part in the content.parts array
                const botReply = candidate.content.parts[0].text;  // Extract the text content
                res.json({ reply: botReply });
            } else {
                res.status(500).json({ reply: "No content found in the AI response." });
            }
        } else {
            console.error("Unexpected API response structure:", response.response);
            res.status(500).json({ reply: "Something went wrong with the AI response. Please try again later." });
        }
    } catch (error) {
        console.error('Error connecting to Gemini API:', error.response?.data || error.message); // Log detailed error

        // Respond with a user-friendly error message
        res.status(500).json({ reply: "Something went wrong. Please try again later." });
    }
});


// Start the server
app.listen(port, () => {
    console.log(`Chatbot app listening at http://localhost:${port}`);
});
