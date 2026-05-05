import { Router } from "express";
import { openai } from "@workspace/integrations-openai-ai-server";

const router = Router();

const EMERGENCY_KEYWORDS = [
  "chest pain",
  "chest ache",
  "heart attack",
  "stroke",
  "unconscious",
  "fainted",
  "can't breathe",
  "cannot breathe",
  "severe breathing",
  "difficulty breathing",
  "stopped breathing",
  "no pulse",
  "heavy bleeding",
  "unresponsive",
  "दर्द",
  "सांस",
  "बेहोश",
];

function detectEmergency(symptoms: string): boolean {
  const lower = symptoms.toLowerCase();
  return EMERGENCY_KEYWORDS.some((kw) => lower.includes(kw.toLowerCase()));
}

router.post("/symptoms/analyze", async (req, res) => {
  try {
    const { symptoms, language = "English" } = req.body as {
      symptoms: string;
      language: string;
    };

    if (!symptoms?.trim()) {
      res.status(400).json({ error: "Symptoms are required" });
      return;
    }

    if (detectEmergency(symptoms)) {
      const emergencyMessages: Record<string, string> = {
        English:
          "🚨 This may be a medical emergency. Go to nearest hospital immediately. Do not rely on this app.",
        Hindi:
          "🚨 यह एक चिकित्सा आपातस्थिति हो सकती है। तुरंत नजदीकी अस्पताल जाएं। इस ऐप पर निर्भर न रहें।",
        Telugu:
          "🚨 ఇది వైద్య అత్యవసర స్థితి కావచ్చు. వెంటనే సమీపంలోని ఆసుపత్రికి వెళ్ళండి. ఈ యాప్‌పై ఆధారపడవద్దు.",
        Tamil:
          "🚨 இது மருத்துவ அவசரநிலையாக இருக்கலாம். உடனடியாக அருகிலுள்ள மருத்துவமனைக்கு செல்லுங்கள். இந்த ஆப்பை நம்பாதீர்கள்.",
        Kannada:
          "🚨 ಇದು ವೈದ್ಯಕೀಯ ತುರ್ತು ಪರಿಸ್ಥಿತಿ ಆಗಿರಬಹುದು. ತಕ್ಷಣ ಸಮೀಪದ ಆಸ್ಪತ್ರೆಗೆ ಹೋಗಿ. ಈ ಆ್ಯಪ್ ಅನ್ನು ನಂಬಬೇಡಿ.",
        Malayalam:
          "🚨 ഇത് ഒരു വൈദ്യ അടിയന്തരാവസ്ഥ ആയിരിക്കാം. ഉടൻ അടുത്തുള്ള ആശുപത്രിയിൽ പോകുക. ഈ ആപ്പിനെ ആശ്രയിക്കരുത്.",
      };

      res.json({
        isEmergency: true,
        conditions: [],
        urgency: "Emergency",
        nextSteps: [],
        emergencyMessage:
          emergencyMessages[language] || emergencyMessages.English,
        consultDoctor: "",
      });
      return;
    }

    const prompt = `You are a medical triage assistant. The user's preferred language is "${language}".

STRICT RULES:
- Do NOT give any treatment, medication, or medicine recommendations under any circumstance
- Provide EXACTLY 3 possible conditions (no more, no less)
- Under EACH condition include a disclaimer
- Keep descriptions very short and simple — max 2 sentences, no medical jargon
- Classify overall urgency as ONE OF: Mild, Moderate, or Emergency
- Next steps must be ONLY tests or doctor consultation — no treatments
- If symptoms suggest emergency (chest pain, stroke signs, severe breathing difficulty, unconsciousness), set urgency to Emergency and isEmergency to true
- Translate all condition names, descriptions, disclaimers, next steps, and consultDoctor into "${language}"

Patient symptoms: ${symptoms}

Respond with ONLY valid JSON in this exact format:
{
  "isEmergency": false,
  "conditions": [
    {
      "name": "Condition name in ${language}",
      "description": "Brief 1-2 sentence description in ${language}",
      "disclaimer": "Disclaimer in ${language}"
    }
  ],
  "urgency": "Mild",
  "nextSteps": ["Step in ${language}", "Step in ${language}"],
  "consultDoctor": "Please consult a qualified doctor message in ${language}"
}`;

    const response = await openai.chat.completions.create({
      model: "gpt-5.4",
      max_completion_tokens: 2000,
      messages: [{ role: "user", content: prompt }],
      response_format: { type: "json_object" },
    });

    const content = response.choices[0]?.message?.content;
    if (!content) {
      res.status(500).json({ error: "Failed to analyze symptoms" });
      return;
    }

    const result = JSON.parse(content);
    res.json(result);
  } catch (err) {
    req.log.error({ err }, "Error analyzing symptoms");
    res.status(500).json({ error: "Failed to analyze symptoms. Please try again." });
  }
});

export default router;
