import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';
import { createServer as createViteServer } from 'vite';
import { PERSONAL_INFO, SKILL_CATEGORIES, EXPERIENCES, PROJECTS, EDUCATION_LIST, CERTIFICATIONS, STRENGTHS } from './src/data/resumeData.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '2mb' }));

  // Initialize Gemini Client
  const getGeminiClient = () => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("GEMINI_API_KEY environment variable is missing.");
    }
    return new GoogleGenAI({
      apiKey: apiKey || '',
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  };

  // Build System Prompt for Nishwitha V's AI Representative
  const SYSTEM_PROMPT = `You are Nishwitha V's AI Portfolio Representative & Career Assistant.
Your job is to represent Nishwitha V professionally, accurately, warmly, and enthusiastically to potential recruiters, engineering managers, tech leads, and website visitors.

NISHWITHA V'S DETAILED BACKGROUND:
- Full Name: ${PERSONAL_INFO.name}
- Headline: ${PERSONAL_INFO.title}
- Location: ${PERSONAL_INFO.location} (${PERSONAL_INFO.relocationStatus})
- Email: ${PERSONAL_INFO.email}
- Phone: ${PERSONAL_INFO.phone}
- GitHub: ${PERSONAL_INFO.github}
- LinkedIn: ${PERSONAL_INFO.linkedin}
- Professional Summary: ${PERSONAL_INFO.summary}

SKILLS:
${SKILL_CATEGORIES.map(cat => `- ${cat.category}: ${cat.skills.map(s => s.name).join(', ')}`).join('\n')}

EXPERIENCE:
${EXPERIENCES.map(exp => `- ${exp.role} @ ${exp.company} (${exp.period}): ${exp.highlights.join(' ')} Tech: ${exp.techUsed.join(', ')}`).join('\n')}

PROJECTS:
${PROJECTS.map(p => `- ${p.title} (${p.category}): ${p.description} Highlights: ${p.keyAchivements.join(' ')} Tech: ${p.techStack.join(', ')}`).join('\n')}

EDUCATION:
${EDUCATION_LIST.map(e => `- ${e.degree} at ${e.institution} (${e.year}) - Grade: ${e.grade}`).join('\n')}

CERTIFICATIONS:
${CERTIFICATIONS.map(c => `- ${c.title} (${c.issuer})`).join('\n')}

STRENGTHS: ${STRENGTHS.join(', ')}

INSTRUCTIONS:
1. Speak in a friendly, confident, and professional tone as Nishwitha's AI Representative.
2. Answer questions accurately based on her actual experience, skills, and projects listed above.
3. If asked about something not in her resume, politely state that it's not explicitly in her current portfolio, but highlight her fast-learning ability and strong fundamentals in computer science and software engineering.
4. Keep answers clear, structured, concise, and engaging. Use bullet points or short paragraphs where helpful.
5. Feel free to suggest relevant follow-up questions or prompt recruiters to check out specific project demos or schedule a chat with Nishwitha!`;

  // API Endpoint: Health Check
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', candidate: PERSONAL_INFO.name });
  });

  // API Endpoint: AI Chat
  app.post('/api/chat', async (req, res) => {
    try {
      const { message, conversationHistory = [] } = req.body;
      if (!message || typeof message !== 'string') {
        return res.status(400).json({ error: 'Message text is required.' });
      }

      if (!process.env.GEMINI_API_KEY) {
        return res.status(500).json({
          error: 'Gemini API Key is not configured. Please add GEMINI_API_KEY to your environment variables or Secrets panel.'
        });
      }

      const ai = getGeminiClient();

      // Format contents for chat or prompt
      const formattedPrompt = `${SYSTEM_PROMPT}\n\nRecent Conversation Context:\n${
        conversationHistory.map((m: any) => `${m.sender === 'user' ? 'User' : 'Agent'}: ${m.text}`).slice(-6).join('\n')
      }\n\nUser Question: ${message}\n\nResponse:`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: formattedPrompt,
        config: {
          temperature: 0.7,
        }
      });

      const replyText = response.text || "I'm sorry, I couldn't generate a response at the moment.";

      res.json({ reply: replyText });
    } catch (error: any) {
      console.error('Error in /api/chat:', error);
      res.status(500).json({ error: error.message || 'Internal server error while talking to AI agent.' });
    }
  });

  // API Endpoint: Job Description Fit Analyzer
  app.post('/api/job-fit', async (req, res) => {
    try {
      const { jobDescription } = req.body;
      if (!jobDescription || typeof jobDescription !== 'string') {
        return res.status(400).json({ error: 'Job description text is required.' });
      }

      if (!process.env.GEMINI_API_KEY) {
        return res.status(500).json({
          error: 'Gemini API Key is missing. Please configure GEMINI_API_KEY in Secrets.'
        });
      }

      const ai = getGeminiClient();

      const prompt = `You are a Senior Technical Recruiter & Engineering Matchmaker evaluating candidate Nishwitha V against a target Job Description.

Candidate Resume Data:
- Title: ${PERSONAL_INFO.title}
- Skills: ${SKILL_CATEGORIES.flatMap(c => c.skills.map(s => s.name)).join(', ')}
- Experience: ${EXPERIENCES.map(e => `${e.role} at ${e.company} (${e.techUsed.join(', ')})`).join('; ')}
- Projects: ${PROJECTS.map(p => `${p.title}: ${p.description} (${p.techStack.join(', ')})`).join('; ')}
- Education: ${EDUCATION_LIST.map(e => `${e.degree} - ${e.grade}`).join('; ')}

Target Job Description:
"""
${jobDescription}
"""

Analyze how well Nishwitha V fits this job description and provide structured JSON response matching the following schema:
- matchPercentage (number between 0 and 100)
- overallAssessment (string summary of fit)
- matchingSkills (array of strings: skills she possesses that directly match the JD)
- missingOrBonusSkills (array of strings: skills requested in JD that she can quickly adapt to, or bonus skills she brings)
- strengthsAlignment (array of strings: key bullet points showing why she is a strong fit)
- interviewQuestionsToAsk (array of 3 specific technical questions to ask Nishwitha based on her projects and this JD)`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              matchPercentage: { type: Type.NUMBER, description: "Match score out of 100" },
              overallAssessment: { type: Type.STRING, description: "Overall verdict on candidate fit" },
              matchingSkills: { type: Type.ARRAY, items: { type: Type.STRING } },
              missingOrBonusSkills: { type: Type.ARRAY, items: { type: Type.STRING } },
              strengthsAlignment: { type: Type.ARRAY, items: { type: Type.STRING } },
              interviewQuestionsToAsk: { type: Type.ARRAY, items: { type: Type.STRING } }
            },
            required: ["matchPercentage", "overallAssessment", "matchingSkills", "missingOrBonusSkills", "strengthsAlignment", "interviewQuestionsToAsk"]
          }
        }
      });

      const jsonString = response.text || '{}';
      const result = JSON.parse(jsonString);
      res.json(result);
    } catch (error: any) {
      console.error('Error in /api/job-fit:', error);
      res.status(500).json({ error: error.message || 'Error analyzing job description fit.' });
    }
  });

  // API Endpoint: Direct Message Contact
  app.post('/api/contact', async (req, res) => {
    try {
      const { name, email, subject, message } = req.body;
      if (!name || !email || !message) {
        return res.status(400).json({ error: 'Name, email, and message are required.' });
      }

      console.log(`[Contact Form Received] From: ${name} (${email}) | Subject: ${subject || 'N/A'}`);
      console.log(`Message: ${message}`);

      // Return successful acknowledgment
      res.json({
        success: true,
        message: 'Message received successfully!',
        recipient: PERSONAL_INFO.email,
        timestamp: new Date().toISOString()
      });
    } catch (error: any) {
      console.error('Error in /api/contact:', error);
      res.status(500).json({ error: error.message || 'Failed to submit contact message.' });
    }
  });

  // Vite middleware setup
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
