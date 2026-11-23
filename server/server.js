const express = require("express");
const dotenv = require("dotenv");
const path = require("path");
const nodemailer = require("nodemailer");

dotenv.config({ path: path.join(__dirname, "..", ".env") });

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json({ limit: "20kb" }));

// Serve the HydroGrow website
app.use(express.static(path.join(__dirname, "..")));

// AI chatbot endpoint
app.post("/api/chat", async (req, res) => {
    try {
        const { message, history = [] } = req.body;

        if (typeof message !== "string" || !message.trim()) {
            return res.status(400).json({
                error: "Please enter a message."
            });
        }

        if (!process.env.AI_API_KEY || !process.env.AI_MODEL) {
            return res.status(500).json({
                error: "The AI API configuration is incomplete."
            });
        }

        // Convert OpenAI-style history ("assistant" -> "model") into Gemini format
        const safeHistory = Array.isArray(history)
            ? history
                .filter(item =>
                    item &&
                    ["user", "assistant"].includes(item.role) &&
                    typeof item.content === "string"
                )
                .slice(-10)
                .map(item => ({
                    role: item.role === "assistant" ? "model" : "user",
                    parts: [{ text: item.content.slice(0, 3000) }]
                }))
            : [];

        const contents = [
            ...safeHistory,
            {
                role: "user",
                parts: [{ text: message.trim().slice(0, 3000) }]
            }
        ];

        // Pass the API key in the URL query string for Vertex AI Express
        const endpoint = `${process.env.AI_API_URL}?key=${process.env.AI_API_KEY}`;

        const response = await fetch(endpoint, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                systemInstruction: {
                    parts: [{
                        text: `You are HydroGrow AI, the helpful assistant
for the HydroGrow hydroponic farming learning and planning hub.

Help users understand hydroponic farming, growing systems,
crop care, materials, water, nutrients, harvesting, and planning.

Give beginner-friendly, clear, practical explanations.
Use organized steps when explaining procedures.
Stay focused on hydroponic farming and the HydroGrow website.
If you are unsure about a detail, say so rather than inventing information.`
                    }]
                },
                contents,
                generationConfig: {
                    temperature: 0.7
                }
            }),
            signal: AbortSignal.timeout(30000)
        });

        const result = await response.json();

        if (!response.ok) {
            console.error("AI API error:", response.status, JSON.stringify(result));
            return res.status(502).json({
                error: "The AI service could not process your request."
            });
        }

        const reply = result.candidates?.[0]?.content?.parts?.[0]?.text;

        if (typeof reply !== "string" || !reply.trim()) {
            return res.status(502).json({
                error: "The AI service returned an empty response."
            });
        }

        res.json({ reply: reply.trim() });

    } catch (error) {
        console.error("Chat endpoint error:", error.message);

        res.status(500).json({
            error: "Something went wrong while contacting the AI service."
        });
    }
});

// Contact form endpoint
app.post("/api/contact", async (req, res) => {
    try {
        const { name, email, subject, message } = req.body;

        // Check required fields
        if (
            typeof name !== "string" ||
            typeof email !== "string" ||
            typeof subject !== "string" ||
            typeof message !== "string"
        ) {
            return res.status(400).json({
                error: "Please complete all contact form fields."
            });
        }

        // Remove unnecessary spaces
        const cleanName = name.trim();
        const cleanEmail = email.trim();
        const cleanSubject = subject.trim().replace(/[\r\n]+/g, " ");
        const cleanMessage = message.trim();

        // Validate empty fields and lengths
        if (!cleanName || !cleanEmail || !cleanSubject || !cleanMessage) {
            return res.status(400).json({
                error: "All fields are required."
            });
        }

        if (
            cleanName.length > 100 ||
            cleanEmail.length > 254 ||
            cleanSubject.length > 150 ||
            cleanMessage.length > 5000
        ) {
            return res.status(400).json({
                error: "One or more fields exceed the allowed length."
            });
        }

        // Basic email validation
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(cleanEmail)) {
            return res.status(400).json({
                error: "Please enter a valid email address."
            });
        }

        // Check email configuration
        const {
            CONTACT_EMAIL_HOST,
            CONTACT_EMAIL_PORT,
            CONTACT_EMAIL_SECURE,
            CONTACT_EMAIL_USER,
            CONTACT_EMAIL_APP_PASSWORD,
            CONTACT_RECEIVER_EMAIL
        } = process.env;

        if (
            !CONTACT_EMAIL_HOST ||
            !CONTACT_EMAIL_PORT ||
            !CONTACT_EMAIL_USER ||
            !CONTACT_EMAIL_APP_PASSWORD ||
            !CONTACT_RECEIVER_EMAIL
        ) {
            return res.status(503).json({
                error: "The contact email service is not configured yet."
            });
        }

        // Create email transporter
        const transporter = nodemailer.createTransport({
            host: CONTACT_EMAIL_HOST,
            port: Number(CONTACT_EMAIL_PORT),
            secure: CONTACT_EMAIL_SECURE === "true",
            auth: {
                user: CONTACT_EMAIL_USER,
                pass: CONTACT_EMAIL_APP_PASSWORD
            }
        });

        // Escape user input before inserting it into HTML
        const escapeHTML = (value) => String(value).replace(/[&<>"']/g, character => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        })[character]);

        // Send inquiry
        await transporter.sendMail({
            from: `"HydroGrow Website" <${CONTACT_EMAIL_USER}>`,
            to: CONTACT_RECEIVER_EMAIL,
            replyTo: cleanEmail,
            subject: `HydroGrow Inquiry: ${cleanSubject}`,
            text: `
Name: ${cleanName}
Email: ${cleanEmail}
Subject: ${cleanSubject}

Message:
${cleanMessage}
            `,
            html: `
                <h2>New HydroGrow Inquiry</h2>
                <p><strong>Name:</strong> ${escapeHTML(cleanName)}</p>
                <p><strong>Email:</strong> ${escapeHTML(cleanEmail)}</p>
                <p><strong>Subject:</strong> ${escapeHTML(cleanSubject)}</p>
                <hr>
                <p><strong>Message:</strong></p>
                <p>${escapeHTML(cleanMessage).replace(/\n/g, "<br>")}</p>
            `
        });

        return res.status(200).json({
            success: true,
            message: "Your inquiry has been sent successfully!"
        });

    } catch (error) {
        console.error("Contact form error:", error.message);

        return res.status(500).json({
            error: "We couldn't send your inquiry. Please try again later."
        });
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`HydroGrow server running at http://localhost:${PORT}`);
});