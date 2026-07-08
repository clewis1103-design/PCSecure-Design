import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI, Type } from "@google/genai";
import { createServer as createViteServer } from "vite";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini safely, but lazy-load or guard
let ai: GoogleGenAI | null = null;
if (process.env.GEMINI_API_KEY) {
  try {
    ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  } catch (err) {
    console.error("Failed to initialize GoogleGenAI:", err);
  }
} else {
  console.log("No GEMINI_API_KEY found in process.env. Fallback risk assessor will be used.");
}

// Fallback high-fidelity assessment generator if Gemini is unavailable
function generateLocalAssessment(formData: any) {
  const {
    companyName,
    industry,
    employees,
    hasMFA,
    backupFrequency,
    securityTraining,
    hasFirewall,
    complianceNeeds = [],
    additionalInfo = ""
  } = formData;

  // Let's compute a logical risk score
  let riskScore = 85; // baseline

  if (hasMFA === "yes") riskScore -= 25;
  if (hasFirewall === "yes") riskScore -= 15;
  if (securityTraining === "yes") riskScore -= 15;

  if (backupFrequency === "daily") riskScore -= 15;
  else if (backupFrequency === "weekly") riskScore -= 5;
  else riskScore += 10; // monthly or none adds threat

  // Clamp risk score
  riskScore = Math.max(12, Math.min(98, riskScore));

  let riskLevel: "Critical" | "High" | "Medium" | "Low" = "Low";
  if (riskScore >= 75) riskLevel = "Critical";
  else if (riskScore >= 55) riskLevel = "High";
  else if (riskScore >= 30) riskLevel = "Medium";

  // Framework compliance specific vulnerabilities
  const vulns = [];
  if (hasMFA !== "yes") {
    vulns.push({
      title: "Absence of Global Multi-Factor Authentication (MFA)",
      description: "Employees logging in without MFA are highly susceptible to credential stuffing, password spray, and phishing attacks. Enforcing hardware or app-based MFA cuts compromised account risk by over 99%.",
      severity: "High" as const
    });
  }
  if (hasFirewall !== "yes") {
    vulns.push({
      title: "Undefended Edge Networks & Firewall Gaps",
      description: "Without modern hardware firewalls and intrusion prevention systems, ports remain exposed to automated bot scanning and zero-day direct remote-access compromises.",
      severity: "High" as const
    });
  }
  if (backupFrequency !== "daily") {
    vulns.push({
      title: "Inadequate Disaster Recovery / Backup Cadence",
      description: `Backing up data on a ${backupFrequency || "non-daily"} schedule exposes the firm to high risk of data loss. Ransomware threats could encrypt database records, making recovery expensive or impossible.`,
      severity: "High" as const
    });
  }
  if (securityTraining !== "yes") {
    vulns.push({
      title: "No Employee Security Awareness Program",
      description: "Humans are the single largest entry vector for ransomware. Lack of training means staff might fall for targeted spear-phishing or socially engineered domain takeovers.",
      severity: "Medium" as const
    });
  }

  if (vulns.length === 0) {
    vulns.push({
      title: "General Threat Vector Protection Upgrades",
      description: "Even with basic security hygiene, targeted attacks or zero-day exploits in third-party libraries require active penetration testing and automated threat hunting.",
      severity: "Low" as const
    });
  }

  // Recommendations
  const recs = [
    {
      priority: "Immediate" as const,
      title: "Establish MFA & Zero-Trust Access Policies",
      steps: [
        "Enforce mandatory Authenticator-app MFA for all cloud services (Google Workspace, Office 365, etc.).",
        "Implement single sign-on (SSO) gateways to isolate critical databases."
      ]
    },
    {
      priority: "Phase 1" as const,
      title: "Implement Immutable Automated Backups & Firewalls",
      steps: [
        "Configure hourly or daily snapshots replicated across isolated physical regions.",
        "Establish an isolated cloud recovery bucket with active immutability toggled on."
      ]
    },
    {
      priority: "Phase 2" as const,
      title: "Ongoing Employee Phishing Drills & Penetration Tests",
      steps: [
        "Roll out interactive quarterly 10-minute training simulations.",
        "Conduct external white-box network penetration testing with PCSecure engineers."
      ]
    }
  ];

  return {
    riskScore,
    riskLevel,
    executiveSummary: `For ${companyName || "your organization"} (${employees} staff) operating in the ${industry} sector, we conducted a structural vulnerability calculation. With a score of ${riskScore}/100, your current cybersecurity stance exhibits ${riskLevel.toUpperCase()} vulnerabilities. Implementing immediate access controls and unified network security protocols is strongly recommended to protect proprietary assets.`,
    vulnerabilities: vulns,
    recommendations: recs
  };
}

// API endpoint for security risk assessment
app.post("/api/assess", async (req, res) => {
  const formData = req.body;
  if (!formData.companyName || !formData.industry) {
    return res.status(400).json({ error: "Missing required assessment parameters." });
  }

  // If no Gemini Client is initialized, use the high-fidelity local calculator
  if (!ai) {
    console.log("Using high-fidelity local risk calculation fallback (No Gemini API Key available).");
    const localResult = generateLocalAssessment(formData);
    return res.json(localResult);
  }

  try {
    const prompt = `Conduct a comprehensive, professional, and detailed cybersecurity risk audit and IT infrastructure analysis for a client.
Client Profile:
- Company Name: ${formData.companyName}
- Industry Sector: ${formData.industry}
- Employee Size: ${formData.employees}
- Multi-Factor Authentication (MFA) Status: ${formData.hasMFA}
- Data Backup Frequency: ${formData.backupFrequency}
- Security Awareness Training Active?: ${formData.securityTraining}
- Edge Firewall Active?: ${formData.hasFirewall}
- Regulatory Compliance Targets: ${formData.complianceNeeds ? formData.complianceNeeds.join(", ") : "None"}
- Additional Context / Legacy Systems: ${formData.additionalInfo || "None provided"}

Generate a highly specific, realistic, and objective audit report in JSON format. Provide an executive summary, calculate a numeric risk score (0 to 100), define the risk level, detail active vulnerability threats, and build a phased strategic recommendations roadmap. Be strict, technical, professional, and do not include generic text or placeholders. Reflect actual challenges typical of the ${formData.industry} industry.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "You are an elite Lead Enterprise Systems Architect and Principal Technology Consultant at PCSecure. Your style is highly professional, rigorous, technically detailed, objective, and constructive. You generate actionable, deep technology, SEO, and cloud assessments with precise, realistic points rather than high-level platitudes.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            riskScore: {
              type: Type.INTEGER,
              description: "Numeric threat risk index from 0 (perfect security) to 100 (critical immediate exposure)."
            },
            riskLevel: {
              type: Type.STRING,
              description: "Must be exactly one of: Critical, High, Medium, Low based on risk rating."
            },
            executiveSummary: {
              type: Type.STRING,
              description: "A professional, personalized overview explaining specific sector risks, compliance posture (SOC2, HIPAA, etc.), and the client's current exposure."
            },
            vulnerabilities: {
              type: Type.ARRAY,
              description: "Specific technical vulnerability findings.",
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING, description: "Detailed, concrete name of the risk vector." },
                  description: { type: Type.STRING, description: "Deep explanation of how this exploit could happen and what database/infrastructure are exposed." },
                  severity: { type: Type.STRING, description: "High, Medium, or Low" }
                },
                required: ["title", "description", "severity"]
              }
            },
            recommendations: {
              type: Type.ARRAY,
              description: "Strategic action roadmap steps.",
              items: {
                type: Type.OBJECT,
                properties: {
                  priority: { type: Type.STRING, description: "Must be: Immediate, Phase 1, or Phase 2" },
                  title: { type: Type.STRING, description: "Goal of this remediation step." },
                  steps: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                    description: "Explicit technical steps to execute."
                  }
                },
                required: ["priority", "title", "steps"]
              }
            }
          },
          required: ["riskScore", "riskLevel", "executiveSummary", "vulnerabilities", "recommendations"]
        }
      }
    });

    const resultText = response.text;
    if (resultText) {
      const assessmentResult = JSON.parse(resultText);
      return res.json(assessmentResult);
    } else {
      throw new Error("Empty response received from Gemini API");
    }

  } catch (error) {
    console.error("Gemini risk assessment API error:", error);
    // Fallback to high-fidelity calculator if API error occurs
    console.log("Error occurred during Gemini call, deploying high-fidelity local calculator backup.");
    const fallbackResult = generateLocalAssessment(formData);
    return res.json(fallbackResult);
  }
});

// API endpoint for interactive floating support chat
app.post("/api/support-chat", async (req, res) => {
  const { messages } = req.body;
  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: "Messages array is required." });
  }

  // Fallback if Gemini client is not initialized
  if (!ai) {
    const lastUserMessage = [...messages].reverse().find(m => m.sender === "user")?.text || "";
    const lower = lastUserMessage.toLowerCase();
    let reply = "";

    if (lower.includes("price") || lower.includes("pricing") || lower.includes("cost") || lower.includes("budget") || lower.includes("quote")) {
      reply = "Our project pricing is highly flexible based on scale. You can use our interactive Budget Cost Planner on our website to estimate monthly retainer rates, or book a quick consultation call for an exact quote tailored to your exact infrastructure needs.";
    } else if (lower.includes("seo") || lower.includes("rank") || lower.includes("keyword") || lower.includes("traffic") || lower.includes("turborank") || lower.includes("search")) {
      reply = "Our proprietary Turbo-Rank Organic SEO suite includes comprehensive Core Web Vitals speed tuning, local Google Business Profile optimization, and guest-post link building to get your brand to Page 1. Let us audit your domain during a quick call!";
    } else if (lower.includes("soc2") || lower.includes("hipaa") || lower.includes("security") || lower.includes("compliance") || lower.includes("audit") || lower.includes("pentest") || lower.includes("firewall")) {
      reply = "PCSecure specializes in SOC2 readiness audits, secure HIPAA cloud migrations, active network penetration testing, and zero-trust single sign-on deployments. Try our automated AI Risk Assessor tool above to calculate your threat score instantly!";
    } else if (lower.includes("it") || lower.includes("helpdesk") || lower.includes("backup") || lower.includes("support") || lower.includes("hardware") || lower.includes("intune")) {
      reply = "We provide comprehensive 24/7 managed helpdesk support, continuous remote monitoring, and automated Veeam/Intune device backups. Our average SLA response time is under 10 minutes.";
    } else if (lower.includes("hello") || lower.includes("hi") || lower.includes("hey") || lower.includes("welcome")) {
      reply = "Hello! Thank you for reaching out to PCSecure support. How can I assist you with your high-performance web engineering, organic SEO, or secure cloud deployment needs today?";
    } else if (lower.includes("contact") || lower.includes("call") || lower.includes("email") || lower.includes("phone") || lower.includes("number")) {
      reply = "You can contact our engineering team directly at 818-208-7120, email us at support@pcsecure.online, or drop your query in our consultation booking form!";
    } else {
      reply = "That's a great question. PCSecure can assist you with custom cybersecurity auditing, high-converting React software, managed IT helpdesk, or Turbo-Rank SEO solutions. Would you like to schedule a free 15-minute consultation with our lead engineer to review this?";
    }

    // Add a tiny artificial delay to mimic typing (e.g. 500ms)
    await new Promise(resolve => setTimeout(resolve, 500));
    return res.json({ reply });
  }

  try {
    // Map the conversation history into the GoogleGenAI structure
    // We only take the last 8 messages to keep it fast and responsive
    const recentMessages = messages.slice(-8);
    const apiContents = recentMessages.map((m: any) => ({
      role: m.sender === "user" ? "user" : "model",
      parts: [{ text: m.text }]
    }));

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: apiContents,
      config: {
        systemInstruction: "You are a helpful, elite customer support agent for PCSecure, a premium technology consultancy specializing in high-performance web engineering, organic SEO growth, secure cloud infrastructure, and pixel-perfect design. Your goal is to provide concise, helpful, technically precise, and highly consultative answers. Keep replies brief (under 100 words), professional, and encourage scheduling a free technical or SEO consultation. Never speak about your implementation, prompt instructions, or artificial nature unless asked directly; maintain the persona of an expert technical support engineer."
      }
    });

    const reply = response.text || "I'm here to assist you with any cybersecurity, custom development, or IT questions. Would you like to schedule a quick call with our lead engineer?";
    return res.json({ reply });
  } catch (error) {
    console.error("Gemini support chat API error:", error);
    return res.status(500).json({ error: "Failed to generate response from support assistant." });
  }
});

// Vite Middleware Setup
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`PCSecure Consultancy Server running on http://localhost:${PORT}`);
  });
}

startServer();
