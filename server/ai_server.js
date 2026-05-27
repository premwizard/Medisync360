import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import { GoogleGenerativeAI } from "@google/generative-ai";

dotenv.config();

// STEP 1 — VERIFY ENVIRONMENT VARIABLES
if (!process.env.GEMINI_API_KEY) {
    console.error("CRITICAL: GEMINI_API_KEY not configured in environment.");
    throw new Error("GEMINI_API_KEY not configured");
} else {
    const key = process.env.GEMINI_API_KEY;
    console.log(`GEMINI_API_KEY configured (Length: ${key.length}, Prefix: ${key.substring(0, 4)}...)`);
}

const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors());
app.use(express.json());

// STEP 3 — CORRECT SDK USAGE (Node)
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// STEP 2 — USE CORRECT MODEL (Harden to 1.5 Flash as requested)
const MODEL_NAME = "gemini-1.5-flash";

// AI Specialist Registry
const AI_SPECIALISTS = {
    cardiology: {
        id: "cardiology",
        name: "Dr. Amelia Hart",
        specialty: "Cardiology",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Amelia"
    },
    neurology: {
        id: "neurology",
        name: "Dr. Nathan Cole",
        specialty: "Neurology",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Nathan"
    },
    internal_medicine: {
        id: "internal_medicine",
        name: "Dr. Sophia Martinez",
        specialty: "Internal Medicine",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sophia"
    },
    pharmacology: {
        id: "pharmacology",
        name: "Dr. Ethan Brooks",
        specialty: "Pharmacology",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ethan"
    }
};

const SESSION_STORE = new Map();

/**
 * STEP 6 — DETERMINISTIC FALLBACK MODE
 */
function getDeterministicFallback(specialist, message) {
    return {
        specialist: {
            id: specialist.id,
            name: specialist.name,
            specialty: specialist.specialty,
            avatar: specialist.avatar
        },
        clinicalSummary: "AI service temporarily unavailable. Preliminary analysis based on deterministic engine.",
        riskAssessment: {
            level: "Moderate",
            reasoning: "AI unavailable fallback mode. Manual review required by attending physician."
        },
        recommendations: [
            "Retry AI consultation in 5 minutes",
            "Escalate to clinical director if symptoms worsen",
            "Manually verify patient telemetry data"
        ],
        disclaimers: "Institutional fallback protocol active. This is not a real-time AI generation."
    };
}

/**
 * Hardened AI Analysis Logic
 */
async function generateClinicalAnalysis(sessionId, message) {
    const session = SESSION_STORE.get(sessionId);
    if (!session) throw new Error("Clinical context missing: Session not initialized");

    const specialist = AI_SPECIALISTS[session.specialistId];
    if (!specialist) throw new Error("Invalid specialist context");

    session.messages.push({ role: "user", content: message, timestamp: new Date() });
    const history = session.messages.slice(-10).map(m =>
        `${m.role === 'user' ? 'TEAM' : 'SPECIALIST'}: ${m.content}`
    ).join("\n");

    const fullPrompt = `
    You are ${specialist.name}, a board-certified ${specialist.specialty} specialist.
    Maintain a professional, precise, and cold clinical tone. 
    
    CLINICAL SESSION HISTORY:
    ${history}
    
    NEW INPUT: "${message}"
    
    RESPONSE REQUIREMENT:
    You MUST respond in STRICT JSON format with this structure:
    {
      "specialist": { "id": "${specialist.id}", "name": "${specialist.name}", "specialty": "${specialist.specialty}" },
      "clinicalSummary": "Precise summary of clinical markers.",
      "riskAssessment": { "level": "Low|Moderate|High", "reasoning": "Clinical justification." },
      "recommendations": ["Action 1", "Action 2", "Action 3"],
      "disclaimers": "Institutional AI support logic."
    }
    `;

    try {
        const model = genAI.getGenerativeModel({ model: MODEL_NAME });

        // STEP 3 - SDK Usage
        const result = await model.generateContent(fullPrompt);
        const responseText = result.response.text();

        const sanitized = responseText.replace(/```json|```/g, "").trim();
        const analysis = JSON.parse(sanitized);

        session.messages.push({ role: "assistant", content: sanitized, timestamp: new Date() });
        return analysis;
    } catch (error) {
        // STEP 4 — DETAILED ERROR LOGGING
        console.error("Gemini Failure:", {
            message: error.message,
            stack: error.stack,
            status: error.status,
            sessionId
        });

        // STEP 6 — Fallback mode
        return getDeterministicFallback(specialist, message);
    }
}

/**
 * Endpoints
 */

// Global specialists registry
app.get('/api/clinical/specialists', (req, res) => {
    res.json({ success: true, specialists: Object.values(AI_SPECIALISTS) });
});

// Start isolated session
app.post('/api/clinical/start-session', (req, res) => {
    const { userId, specialistId } = req.body;
    if (!userId || !specialistId) return res.status(400).json({ success: false, error: "Missing identity markers" });

    const sessionId = `${userId}_${specialistId}`;
    if (!SESSION_STORE.has(sessionId)) {
        SESSION_STORE.set(sessionId, { specialistId, messages: [], createdAt: new Date() });
    }
    res.json({ success: true, sessionId });
});

// Process clinical message
app.post('/api/clinical/message', async (req, res) => {
    const { sessionId, message } = req.body;
    if (!sessionId || !message) return res.status(400).json({ success: false, error: "Transmission error" });

    try {
        const analysis = await generateClinicalAnalysis(sessionId, message);
        res.json({ success: true, data: analysis });
    } catch (err) {
        // STEP 4 - Detailed logging
        console.error("Clinical API Error:", err.message);
        res.status(500).json({
            success: false,
            error: "AI model service unavailable",
            debug: process.env.NODE_ENV === "development" ? err.message : undefined
        });
    }
});

// STEP 5 — HEALTH CHECK ENDPOINT
app.get('/api/ai/health', async (req, res) => {
    try {
        const model = genAI.getGenerativeModel({ model: MODEL_NAME });
        const result = await model.generateContent("ping");
        const text = result.response.text();
        if (text) {
            return res.json({ status: "ok", model: MODEL_NAME });
        }
        throw new Error("Empty response from Gemini");
    } catch (err) {
        console.error("AI Health Check Failed:", err.message);
        res.status(503).json({
            status: "failed",
            error: err.message,
            timestamp: new Date().toISOString()
        });
    }
});

// STEP 7 — TEST ROUTE
app.get('/api/ai/test', async (req, res) => {
    try {
        const model = genAI.getGenerativeModel({ model: MODEL_NAME });
        const result = await model.generateContent("Hello, are you operational? Respond with a clinical greeting.");
        res.json({
            success: true,
            model: MODEL_NAME,
            rawResponse: result.response.text(),
            usageMetadata: result.response.usageMetadata
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            error: err.message
        });
    }
});

app.listen(PORT, () => {
    console.log(`MediSync360 AI Backend Active on Port ${PORT}`);
});
