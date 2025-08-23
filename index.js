// Import required modules
import express, { response } from 'express';
import bodyParser from 'body-parser';
import axios from 'axios';

const app = express();
const port = 3000;

// Gemini API configuration
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI("AIzaSyD4HqBVFG6n8SSv2Vo2stZqXKk6GLtc9eM");
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

// Middleware to parse JSON data
app.use(bodyParser.json());

// Serve static files (like HTML, CSS, JS) from the "public" directory
app.use(express.static('public'));

// Few-shot examples for prompt creation
const examples = [
    { query: "How are you doing?", response: "I am good. How can I help you today?" },
    { query: "Can you tell me about Induke?", response: "Induke is an innovative platform designed to transform how organizations manage their remote workforce. Induke provides a comprehensive suite of tools to track employee productivity, manage tasks, and generate insightful reports." },
    { query: "Can you tell me about features offered by Induke?", response: "Induke offers real-time monitoring, productivity tracking, and detailed reporting features that enable organizations to maintain transparency and accountability." },
    { query: "How can Induke help with workforce planning?", response: "Using Induke’s data visualization tools, organizations can predict future workforce needs based on current productivity trends and task completion rates." },
    { query: "How does Induke help in planning?", response: "Induke’s reporting and analytics modules enable organizations to regularly evaluate and refine their workforce management strategies, ensuring alignment with evolving business objectives." },
    { query: "Can Induke help in skill assessment?", response: "Induke tracks competencies using its dashboards and detailed reporting features, offering actionable insights to both managers and employees." },
    { query: "What performance indicators does Induke focus on?", response: "Induke’s competency model focuses on key performance indicators like time management, task efficiency, project completion rates, and employee engagement levels." },
    { query: "What can I do on this platform?", response: "This platform allows you to manage your company, employees, and departments efficiently. You can either register a new company or join an existing one as an employee" },
    { query: "How can I use this platform to manage my work?", response: "This platform allows you to manage your company, employees, and departments efficiently. You can either register a new company or join an existing one as an employee" },  
    { query: "How do I start using the platform?", response: "To start using the platform, you need to sign in or register. Once signed in, you can choose whether you are an employee or if you'd like to register a new company" },
    { query: "What’s the first step to get started on this platform?", response: "To start using the platform, you need to sign in or register. Once signed in, you can choose whether you are an employee or if you'd like to register a new company" },
    { query: "I am an employee. How do I join my company?", response: "Select 'Are you an employee?' during the sign-in process. We'll send an email to your employer with a request for you to join the company."},
    { query: "What’s the process for joining my company as an employee?", response: "Select 'Are you an employee?' during the sign-in process. We'll send an email to your employer with a request for you to join the company." },
    { query: "I didn't receive the email to join my company. What should I do?", response: "Please check your spam or junk folder. If the email isn't there, ensure you entered the correct email address and ask your employer to resend the invitation." },
    {query:"I want to register my company. What do I do?", response:"Select 'I want to register the company' after signing in. You'll be routed to a form to enter your company details, such as name and country."},
    {query:"What steps are required to register a new company?", response:"Select 'I want to register the company' after signing in. You'll be routed to a form to enter your company details, such as name and country."},
    {query:"How do I add departments to my company? ", response:"After filling out the company registration form, you'll be redirected to a form to add departments to your company. Simply enter the department names to complete the setup."},
    {query:"How can I create departments for my company?", response:"After filling out the company registration form, you'll be redirected to a form to add departments to your company. Simply enter the department names to complete the setup."},
    {query:"What roles exist on this platform?", response:"The platform has three main roles: Company Owners, Managers, and Employees. Owners can create managers, assign projects, and view logs. Managers oversee teams, assign tasks, and manage projects. Employees work on assigned tasks and log their activities"},
    {query:" Who can use this platform, and what roles are available?", response:"The platform has three main roles: Company Owners, Managers, and Employees. Owners can create managers, assign projects, and view logs. Managers oversee teams, assign tasks, and manage projects. Employees work on assigned tasks and log their activities"},
    {query:"What can a company owner do on this platform?", response:"A company owner can create managers, assign projects to managers and their teams, monitor daily logs, check-in/check-out times, and view screen time and activity logs for all members."},
    {query:"What actions can a company owner perform here?", response:"A company owner can create managers, assign projects to managers and their teams, monitor daily logs, check-in/check-out times, and view screen time and activity logs for all members."},
    {query:"What can a manager do on this platform?", response:"Managers can be assigned to projects, oversee a team of employees, and assign tasks to team members. They are also responsible for ensuring tasks are completed within deadlines"},
    {query:"What tasks can managers handle on this platform", response:"Managers can be assigned to projects, oversee a team of employees, and assign tasks to team members. They are also responsible for ensuring tasks are completed within deadlines"},
    {query:"How do I add a new project?", response:"To add a new project, log in to the platform and fill out the project creation form. You can assign a manager and team members to the project during this process."},
    {query:"How can I set up a new project?", response:"To add a new project, log in to the platform and fill out the project creation form. You can assign a manager and team members to the project during this process."},
    {query:"What information is needed to create a project?", response:"To create a project, you need to provide the project name, description, and assign a manager along with team members to the project."},
    {query:"What details should I provide when creating a project?", response:"To create a project, you need to provide the project name, description, and assign a manager along with team members to the project."},
    {query:"Can I assign a project to multiple managers?", response:"Currently, each project is assigned to a single manager who will oversee the team members working on the project"},
    {query:"How many managers can I assign to a single project?", response:"Currently, each project is assigned to a single manager who will oversee the team members working on the project"},
    {query:"How do I assign tasks to employees?", response:"Managers can assign tasks by filling out the task creation form after logging in. The form allows you to specify the task details, deadline, and the team member responsible"},
    {query:"How can I assign work to employees?", response:"Managers can assign tasks by filling out the task creation form after logging in. The form allows you to specify the task details, deadline, and the team member responsible"},
    {query:"How can I view the logs and activities of employees?", response:"Company owners can view the daily logs, screen time, and activity of all members. This information is available on the dashboard, where you can filter by team members or specific time periods"},
    {query:"How do I check the logs and activities of team members", response:"Company owners can view the daily logs, screen time, and activity of all members. This information is available on the dashboard, where you can filter by team members or specific time periods"},
    {query:"Where can I find the weekly and monthly reports?", response:"You can go to the Reports tab and generate both weekly and monthly reports or Weekly and monthly reports can be generated from the Reports tab on the platform"},
    {query:"How do I generate a report for the week or month?", response:"You can go to the Reports tab and generate both weekly and monthly reports or Weekly and monthly reports can be generated from the Reports tab on the platform"},
    {query:"Where is my data stored and is it secure?", response:"We respect your companies’ privacy and security. All of the time-tracking and screenshot data is securely stored and encrypted using 256-bit AES encryption."},
    {query:"Do remote team members can see when screenshots are taken?", response:"We believe in transparency and value our customer’s trust. After your remote team members install our desktop application, they will have full control of when the time tracking begins (along with screenshot taking) and when it stops. They can see the last screenshot taken, so they will be fully aware of what’s being uploaded for managerial review."},
    {query:"Can I see which application  my team member use?", response:"Yes, you will be able to see which windows applications your remote team members are using and the percentage of time they are using them."},
    {query:"What is an activity level and how it is calculated?", response:"Activity level tracking is a feature designed to keep track of user activity based on the keyboard usage and mouse movements. Monitask is not a spying tool, so it does not record the actual keys that were pressed. Instead, Monitask collects activity of a user and how active they were working within each 10 minute period. If there was no mouse our keyboard usage – the time will not be counted as working. A good activity level to is anything over 50%."},
    {query:"No that's all, thanks for the help.", response:"You're welcome! Please let me know if there's anything i can help with."},
    {query:"No that's all, thanks for the help.", response:"Glad to help! Have a nice day."},
    // {query:"", response:""},
];

// Function to create a prompt with few-shot examples
function createPrompt(fewShotExamples, userQuery) {
    let prompt = "You are the AI assistant for a software called Induke, which offers a remote work management system. Answer the following query as asked by a user:\n\n";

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
