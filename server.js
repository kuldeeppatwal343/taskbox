const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

// Helper to simulate AI UI generation
const generateUIFromPrompt = (prompt) => {
    const p = prompt.toLowerCase();
    
    // Default layout structure
    const config = {
        layout: { 
            type: "column", 
            padding: 24, 
            bgColor: "background.primary", 
            justifyContent: "flex-start",
            alignItems: "stretch",
            gap: 16 
        },
        sections: {
            top: [],
            bottom: []
        }
    };

    // Keyword: OTP / verifyotp
    if (p.includes('otp') || p.includes('verify')) {
        config.sections.top = [
            { type: "CustomImage", props: { height: 180, width: 180, position: "center" } },
            { type: "Label", props: { text: "Verify your OTP", textStyle: "H1", position: "center" } },
            { type: "Label", props: { text: "Enter the code we sent to your device.", textStyle: "BodyRegular", color: "text.secondary", position: "center" }, spacing: 32 },
            { type: "OTPGroup", key: "otp", props: { length: 4, type: "Large" }, spacing: 32 }
        ];
        config.sections.bottom = [
            { type: "Button", props: { title: "Confirm & Continue", type: "Primary" } },
            { type: "Label", props: { text: "Didn't receive it? Resend in 30s", textStyle: "BodySmall", color: "text.secondary", position: "center" } }
        ];
    } 
    // Keyword: Login / GetStarted
    else if (p.includes('login') || p.includes('get started')) {
        config.sections.top = [
            { type: "Label", props: { text: "Welcome Back!", textStyle: "H1" } },
            { type: "Label", props: { text: "Enter your credentials to access your account", textStyle: "BodyRegular", color: "text.secondary" }, spacing: 24 },
            { type: "InputBox", key: "username", props: { placeholder: "Username or Email", inputBoxType: "text" } },
            { type: "InputBox", key: "password", props: { placeholder: "Password", inputBoxType: "password" } }
        ];
        config.sections.bottom = [
            { type: "Button", props: { title: "Login Now", type: "Primary" } }
        ];
    }
    // Keyword: Dummy / fallback
    else {
        config.sections.top = [
            { type: "Label", props: { text: "Generated Screen", textStyle: "H2" } },
            { type: "Label", props: { text: `We found no specific template for your prompt "${prompt}", so here is a generic screen.`, textStyle: "BodyRegular" } },
            { type: "InputBox", key: "field_1", props: { placeholder: "Type something..." } }
        ];
        config.sections.bottom = [
            { type: "Button", props: { title: "Continue Process", type: "Primary" } }
        ];
    }

    return config;
};

// Mode: Generate
app.post('/api/antigravity', (req, res) => {
    const { prompt, mode, existingJson } = req.body;
    console.log(`Received request: [${mode}] ${prompt}`);

    if (mode === 'generate') {
        const result = generateUIFromPrompt(prompt);
        res.json(result);
    } else if (mode === 'modify') {
        const result = existingJson || generateUIFromPrompt(prompt);
        // Simple mock of modification (adding a label at the end of top section)
        if (result.sections && result.sections.top) {
            result.sections.top.push({
                type: "Label",
                props: { text: `Modified based on: ${prompt}`, textStyle: "BodySmall", color: "text.success" }
            });
        }
        res.json(result);
    } else {
        res.status(400).send('Invalid mode');
    }
});

app.listen(port, '0.0.0.0', () => {
    console.log(`Antigravity Dev Server running at http://0.0.0.0:${port}`);
    console.log(`Ready to handle UI generation requests.`);
});
