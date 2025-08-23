import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI("AIzaSyD4HqBVFG6n8SSv2Vo2stZqXKk6GLtc9eM");
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

export default async function handler(req, res) {
    if (req.method !== "POST") {
        return res.status(405).json({ error: "Method not allowed" });
    }



// const examples = [
//   {
//     query: "What is Paysetra?",
//     response: "Paysetra (powered by Datasoft Solutions) is an intelligent accounts receivable automation platform for B2B, helping businesses accelerate payments, create exceptional customer experiences, synchronize with accounting systems, consolidate real-time data, and maintain smooth customer payment journeys."
//   },
//   {
//     query: "How do I sign up for a Paysetra account?",
//     response: "Go to Paysetra's website and click 'Get Started.' Provide your personal and business details. Paysetra’s team will contact you through the merchant application process. Once approved (in 1-5 days), payment methods like credit/debit cards, ACH, digital currency, or forex will be enabled. Then you can log in to your Merchant Portal. You can also start in Test or Demo Mode to practice invoicing and simulate payments."
//   },
//   {
//     query: "What are the benefits of using Paysetra?",
//     response: "Paysetra boosts cash flow and business productivity through its customer portal, automated messaging, in-country payment methods, and real-time synchronization with accounting systems."
//   },
//   {
//     query: "How do I log in and start using Paysetra?",
//     response: "To start using Paysetra, log in with the email and password you used during sign-up. If Two-Factor Authentication is enabled, complete that step next. After logging in, you'll be directed to your main dashboard. Initial setup includes creating profiles and teams, setting up an email profile, configuring invoice templates, taxes, and integrations."
//   },
//   {
//     query: "What does the Paysetra dashboard show?",
//     response: "The dashboard gives a real-time view of accounts receivable with widgets like Projected Cash Receipts, Action Items, Collections, A/R Aging, Paid, Top Debtors, Outstanding Invoices, and Team Activities. You can customize it by toggling widgets, reordering them, then saving and refreshing."
//   },
//   {
//     query: "How do I enable Dark Mode in Paysetra?",
//     response: "To enable Dark Mode, go to your Profile section, find and click the Dark Mode toggle—it switches the interface to a dark theme which reduces eye strain and improves visual comfort in low-light environments."
//   },
//   {
//     query: "What can I do in profile settings in Paysetra?",
//     response: "In Profile Settings, you can update contact details and profile picture, change your password, and enable Two-Factor Authentication (2FA). To do this, go to the Profile menu, click Edit, make changes, and press Save. For 2FA, choose your authenticator method, scan with QR code, verify code, and save."
//   },
//   {
//     query: "What are Company Settings in Paysetra?",
//     response: "The Company Settings is the master control center for your organization. Here, you can manage profiles, teams, billing centres, customize invoicing appearance, taxes, automation, enhance security, and configure the customer portal."
//   },
//   {
//     query: "What is Business Settings used for in Paysetra?",
//     response: "In Business Settings, you configure your business profile, manage teams and users, optimize your email communications, oversee billing centres, and tailor customer support options."
//   },
//   {
//     query: "What is the Profile section under Business Settings?",
//     response: "The Profile section under Business Settings is your company’s contact card. You can add business details and enable clients to pay in their local currency, ensuring transparency and better customer communication."
//   },
//   {
//     query: "Why should I set up Teams in Paysetra?",
//     response: "Teams allow you to group users together for easier management and collaboration. The Teams module includes sub-sections like Teams, Users, Module Permissions, and Billing Centres to optimize onboarding and organization."
//   },
//   {
//     query: "Who can access Paysetra as Users?",
//     response: "Users are individuals with credentials to sign in to the Paysetra Merchant Portal. Typically, there are two user types: Super Admin and Standard User, each with appropriate access levels."
//   },
//   {
//     query: "How do Email settings help in Paysetra?",
//     response: "Email Settings let you configure a single outgoing email address to send notifications and essential documents to customers and merchants, enabling real-time updates and streamlined communication."
//   },
//   {
//     query: "What is SMS Provider in Paysetra?",
//     response: "The SMS Provider option allows you to automate messaging workflows—sending reminders, alerts, and updates via SMS, email, or in-app notifications to enhance customer interaction."
//   },
//   {
//     query: "What are Billing Centres in Paysetra?",
//     response: "Billing Centres help you group customers and their invoices, assign them to specific merchant users, and improve invoice accuracy, accountability, and financial management."
//   },
//   {
//     query: "What does AvaTax integration do in Paysetra?",
//     response: "AvaTax integration automatically calculates accurate real-time sales tax for invoices, items, recurring invoices, credit notes, or payment links—and lets you track its activity via AvaTax logs."
//   },
//   {
//     query: "What are Advanced Options in Paysetra?",
//     response: "Advanced Options allow you to toggle optional features like real-time currency conversion and AvaTax on or off, tailored to your invoicing and payment needs."
//   },
//   {
//     query: "What can I do in General Settings of Paysetra?",
//     response: "General Settings let you customize features like selecting between Normal or Simple Invoice modes, applying credit notes to invoices, and managing dispute reason categories."
//   }
// ];


const examples = [
  // Foundational Overview
  {
    query: "What is Paysetra?",
    response: "Paysetra (powered by Datasoft Solutions) is an intelligent accounts receivable automation platform for B2B, helping businesses accelerate payments, create exceptional customer experiences, synchronize with accounting systems, consolidate real-time data, and maintain smooth customer payment journeys."
  },
  {
    query: "How do I sign up for a Paysetra account?",
    response: "Go to Paysetra's website and click 'Get Started.' Provide your personal and business details. Paysetra’s team will contact you through the merchant application process. Once approved (in 1-5 days), payment methods like credit/debit cards, ACH, digital currency, or forex will be enabled. Then you can log in to your Merchant Portal. You can also start in Test or Demo Mode to practice invoicing and simulate payments."
  },
  // Dashboard & UI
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
  // Company Settings Modules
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
  },
  // General Sub-modules (Autopay, Branding, etc.)
  {
    query: "What is Autopay in Paysetra?",
    response: "Autopay automates invoice payments, ensuring timely transactions. It reduces manual work and allows options like paying on the due date, before the due date, or on a specific day."
  },
  {
    query: "How do I set up Autopay?",
    response: "Go to Company Settings > General Settings > Autopay. Click Edit, enable Autopay, configure options like pay on due date, pause, disputed invoice payment, manual/automatic retries, and Save changes."
  },
  {
    query: "Can I set up Autopay for individual customers?",
    response: "Yes, navigate to Customers > Select Customer > Autopay Settings. Configure Autopay and add a payment method (Visa, MasterCard, Amex, or Bank Transfer). Save the settings to enable Autopay for that customer."
  },
  {
    query: "What payment methods are supported in Autopay?",
    response: "Supported payment methods include Visa, MasterCard, Amex, and Bank Transfer. Each requires details like cardholder name or account info, and then verification."
  },
  {
    query: "What is Branding in Paysetra?",
    response: "The Branding module lets you create a unique identity for your business. You can upload logos, favicons, change colors, and customize the look of the Merchant and Customer Portals."
  },
  {
    query: "How do I configure Branding settings?",
    response: "Navigate to Company Settings > Branding. From there, upload your logo, favicon, adjust colors for headers, navigation, and buttons. You can also customize login screen backgrounds for Merchant and Customer Portals."
  },
  {
    query: "Where does branding appear in Paysetra?",
    response: "Branding affects the Login interface, Header, Side Navigation bar, and Customer Portal. Elements like logos, colors, icons, and backgrounds will reflect your brand identity."
  },
  {
    query: "What are Installment Plans in Paysetra?",
    response: "Installment Plans let businesses offer buy now pay later options. Customers can pay invoices in parts according to their feasibility."
  },
  {
    query: "How do I create an Installment Plan?",
    response: "Go to Company Settings > Installment Plans. Click Add, enter plan name, select visibility (all or specific customers), configure amounts, number of installments, fees, and Save the plan."
  },
  {
    query: "Can I make an Installment Plan visible to all customers?",
    response: "Yes, when creating a plan, enable 'Visible to All Customers'. Alternatively, you can use filters to select specific customers."
  },
  {
    query: "What are Data Table options in Paysetra?",
    response: "Data Table options let users customize table functionalities, like paginator size, column sorting, column filtering, jump to a specific page, and exporting to PDF/CSV."
  },
  {
    query: "How do I update Data Table settings?",
    response: "Go to Company Settings > Data Table. Click Edit, configure options like sorting, filtering, paginator size, and exporting options, then Save changes."
  },
  {
    query: "What are Dispute Reasons in Paysetra?",
    response: "Dispute Reasons are justifications raised against invoices that halt processing. They can relate to the entire invoice or specific charges."
  },
  {
    query: "How do I add a Dispute Reason?",
    response: "Go to Company Settings > Dispute Reasons. Click Add, enter the reason, enable Active status, and Save. You can also Edit or Delete reasons later."
  },
  // Customers & Receivables Flow
  {
    query: "How do I enable Customer Portal for clients?",
    response: "Go to the sprocket icon > Company Settings > Customer Settings > Customer Portal. Click Edit, enable Customer Portal Access, Promise to Pay, Dispute, and Support Inbox toggles, then Save."
  },
  {
    query: "How do I access Customers & Receivables?",
    response: "Click the three-slash menu (≡), select Customers & Receivables. You’ll find sub-sections like Customers, Invoices, Recurring Invoices, Payment History, Credit Notes, and Scheduled Payments."
  },
  {
    query: "How to add a new customer in Paysetra?",
    response: "Go to ≡ > Customers & Receivables > Customers. Click Add. Fill in Customer Details, Addresses, and Contacts. Set access, add logo, configure portal permissions, and Save."
  },
  {
    query: "What actions can I perform from the Customer Details tab?",
    response: "Click a customer name to view details. You can Edit Customer, Send Notice, change Payment Setting, update Autopay, Record Payment, provide portal access, and perform actions from the three-dot menu (View, Edit, Preview, Send Invoice, Send Reminder, Delete)."  
  },
  {
    query: "How to add a Payment Plan for a customer?",
    response: "Go to ≡ > Customers & Receivables > Customers, select a customer, open Payment Plan section. Click Add, select invoices, plan name, number of payments, fee type, then configure dates and amounts, and Save."
  },
  // Invoicing (Normal + Simple)
  {
    query: "How do I create an invoice in Normal Mode?",
    response: "Go to ≡ > Customers & Receivables > Invoices. Click Add+, select customer, fill invoice number, currency, exchange rate, address, term, dates, billing centre, attachments, items (with tax/discount), then Save."
  },
  {
    query: "What actions are available on invoices in Normal Mode?",
    response: "Options include Download, Dispute, Edit, Send, Reminder, Record Payment, Promise to Pay, Credit Note, depending on invoice status (Awaiting Funds, Paid, Partially Paid, etc.)."
  },
  {
    query: "What is Simple Invoice Mode?",
    response: "Simple Mode streamlines invoice creation—enter invoice number, amount, due date only. No items or taxes. Great for service businesses."
  },
  {
    query: "How to create an invoice in Simple Mode?",
    response: "Go to ≡ > Customers & Receivables > Invoices, click Add+, select or add customer, enter amount, due date, add note/attachment if needed, then Save."
  },
  {
    query: "What actions are available in Simple Invoice Mode?",
    response: "You can Edit, Send Email, Export PDF, Record Payment, Send Reminder, Dispute, Add Credit Note, use QR codes, and Duplicate or delete the invoice."
  },
  {
    query: "How to mark an invoice as Promise to Pay?",
    response: "From invoice view, click the Promise to Pay icon, pick a payment date, add notes, then Save to mark it as committed for future payment."
  },
  {
    query: "How to open a dispute on an invoice?",
    response: "Click the Dispute icon, select a reason, optionally add a message, then click Dispute to flag it and initiate resolution."
  },
  {
    query: "How do I add a Credit Note for an invoice?",
    response: "Click the Credit Notes icon, customize items, billing centre, amounts, hit Save to apply. Use the QR Code icon to generate a QR or download it."
  },
  {
    query: "How can I use QR codes with invoices?",
    response: "Click the QR Code icon next to an invoice to view, download, or copy a link that lets customers pay via QR code."
  },
  {
    query: "What invoice statuses appear in the Customer Portal timeline?",
    response: "Timeline includes statuses like Open, Partially Paid, Paid, Promise to Pay, Promise Broken, Disputed, Awaiting Funds, Refunded, Cancelled, Dispute Resolved."
  },
  // Recurring Invoices
  {
    query: "How do I create a fixed recurring invoice?",
    response: "Go to ≡ > Customers & Receivables > Recurring Invoices > Fixed. Add customer, currency, frequency, billing info, items, totals, then Save to schedule recurring billing."
  },
  {
    query: "How to create a variable recurring invoice?",
    response: "In Recurring Invoices > Variable, click Add. Choose customer, frequency (e.g., monthly, quarterly), items, prices, tax, amount, and Save to automate flexible billing."
  },
  {
    query: "What is a Data Stream in recurring invoicing?",
    response: "Data Streams allow you to dynamically update invoice quantities. You set stream type, year, frequency, date details, then Save & Process to reflect changes in recurring invoices."
  },
  // Capture Inbox (OCR)
  {
    query: "What is Capture Inbox in Paysetra?",
    response: "Capture Inbox uses OCR to scan uploaded documents (PDFs/images), auto-extract invoice data, let you review and correct it, and then convert it into a new invoice."
  },
  {
    query: "How does Paysetra OCR work?",
    response: "OCR uploads document, recognizes text, extracts fields (invoice number, dates, amounts), shows for validation, and allows seamless integration into invoice creation."
  },
  {
    query: "How do I configure Capture Inbox?",
    response: "Go to sprocket > Company Settings > Invoice Settings > Capture Inbox. Edit default upload email, field defaults, duplicate detection rule, attach original doc, then Save."
  },
  {
    query: "How does Duplicate Detection work with OCR?",
    response: "Two modes: 'Mark as Duplicate for Review' flags duplicates for manual review; 'Automatically Archive' moves them straight to archive if duplicate is detected."
  },
  {
    query: "What happens after OCR extraction?",
    response: "Once data is extracted, you publish it to create a new invoice. If incomplete, invoices go to the Unpublished folder with Review status; you can map missing fields and then publish."
  },
  // Tasks & Cadences
  {
    query: "What is Tasks & Activities in Paysetra?",
    response: "Tasks & Activities lets you track invoicing-related tasks centrally. You can add tasks, assign teams or users, set dates, priorities, and track progress."
  },
  {
    query: "How do I add a Task?",
    response: "Go to ≡ > Tasks & Activities. Click Add+, enter title, description, type, start/due date, team/user, priority, status, then Save."
  },
  {
    query: "What task actions are available?",
    response: "Click the three-dot menu on a task to View, Edit, Take Ownership, Remove, Add Follow-up, Add Comment, View History, or mark as Promise to Pay."
  },
  {
    query: "How can I filter tasks?",
    response: "In the Task & Activities screen, click Filter and choose criteria like Due Date, Status, or Priority, then Apply to narrow the list."
  },
  {
    query: "What are Cadences in Paysetra?",
    response: "Cadences let you set automated reminders or events triggered by invoice conditions. You define cadence name, type, events, templates, timing, and tie them to customers."
  },
  {
    query: "How do I create a Cadence?",
    response: "Go to sprocket > Cadences. Click Add+, enter name/type/mode, add events with conditions and message templates, choose customers, then Save."
  },
  // Advanced Payment & Templates
  {
    query: "What are Advanced Payment Settings?",
    response: "Advanced Payment Settings let you enable or disable payment gateways, flag custom methods, configure fees, exchange rates, and manage visibility (e.g., Other Currency) on checkout."
  },
  {
    query: "How do I manage Templates in Paysetra?",
    response: "Go to sprocket > Templates. Click Add+, choose Invoice or Notice template type, set name, subject, message, merge fields/tables, and Save. You can edit, view or delete templates."
  },
  // Payment History & Credit Notes
  {
    query: "What is Payment History in Paysetra?",
    response: "Payment History logs all invoice payments—cancelled, paid, or recycled. You can view chronologic status changes, manage cash flow, track late or outstanding payments."
  },
  {
    query: "How do I view Payment History?",
    response: "Go to ≡ > Customers & Receivables > Payment History. You'll see a list of payments and their status timelines like Disputed, Awaiting Funds, Paid, Refunded, Promise to Pay, etc."
  },
  {
    query: "What actions can I perform in Payment History?",
    response: "From the Actions menu, you can View Payment, Cancel Credit Note, Send Receipt, or Download Receipt for a selected payment."
  },
  {
    query: "How do I add a Credit Note?",
    response: "Go to ≡ > Customers & Receivables > Credit Notes. Click Add+, select customer, fill items/details, attach files if needed, then Save. You can edit, delete, or apply credit notes to invoices."
  },
  {
    query: "How does tax work on Credit Notes?",
    response: "If AvaTax integration is enabled, the 'Calculate Tax' button appears on the Credit Note form to compute tax automatically."
  },
  // Scheduled Payments
  {
    query: "What are Scheduled Payments?",
    response: "Scheduled Payments display upcoming payments based on Payment Plans or Instalment Plans. You can access them under ≡ > Customers & Receivables > Scheduled Payments."
  },
  {
    query: "How do I process Scheduled Payments?",
    response: "In Scheduled Payments, click the Actions menu (epsilon icon) next to a plan and choose 'Process Payment' to trigger the scheduled debit."
  },
  // Reconciliation Flow
  {
    query: "What is Reconciliation in Paysetra?",
    response: "Reconciliation checks whether card payments were actually transferred to the merchant account. Once verified, invoices update from Paid to Reconciled, and journal entries sync for accounting users."
  },
  {
    query: "How does Cash Application work?",
    response: "In Cash Application (≡ > Reconciliation > Cash Application), you import bank statements, match against invoices, then Post or Unapply payments. Handle Overpayments (generate Credit Note) or Underpayments (leave or write off)."
  },
  {
    query: "What are Card Transactions in Reconciliation?",
    response: "Card Transactions includes summary, transaction statuses (Approved, Reconciled, Refunded, Voided), Deposits (Matched, No Match, Partial Match), Billing summary, and Chargebacks."
  }
];

    function createPrompt(fewShotExamples, userQuery) {
      //  let prompt = "You are the AI assistant for a software called Induke, which offers a remote work management system. Answer the following query as asked by a user:\n\n";
let prompt = "You are the AI assistant for Paysetra, a fintech platform that provides secure and seamless payment solutions for businesses and individuals. Answer the following query clearly and helpfully:\n\n";

        // Add few-shot examples to the prompt
        fewShotExamples.forEach(example => {
            prompt += `query: ${example.query}\nresponse: ${example.response}\n\n`;
        });

        // Add the user's query
        prompt += `query: ${userQuery}\nresponse:`;

        return prompt;
    }


    try {
        const { message } = req.body;
        console.log(message)
        const examplePrompts = createPrompt(examples, message);

        const prompt = `You are the AI assistant for Paysetra. Answer user queries about the platform.\n\nUser: ${message}\nBot:`;

        const response = await model.generateContent(prompt);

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
 
       // res.status(200).json({ reply: botReply });

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Something went wrong." });
    }




}
