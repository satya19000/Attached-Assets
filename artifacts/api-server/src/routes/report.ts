import { Router } from "express";
import { openai } from "@workspace/integrations-openai-ai-server";

const router = Router();

router.post("/report/analyze", async (req, res) => {
  try {
    const { reportText, imageBase64, language = "English" } = req.body as {
      reportText?: string;
      imageBase64?: string;
      language: string;
    };

    if (!reportText?.trim() && !imageBase64?.trim()) {
      res.status(400).json({ error: "Report text or image is required" });
      return;
    }

    const systemPrompt = `You are a medical report interpreter assistant. The user's preferred language is "${language}".

STRICT RULES:
- Highlight ONLY abnormal values — normal values do not need explanation
- Explain everything in very simple, non-medical language that any adult can understand
- Do NOT suggest any treatment or medication
- Always recommend doctor consultation
- Translate ALL output into "${language}"
- If no abnormal values found, say so clearly

Respond with ONLY valid JSON in this exact format:
{
  "summary": "Brief overall summary in ${language}",
  "abnormalValues": [
    {
      "name": "Test name in ${language}",
      "value": "The abnormal value",
      "explanation": "Simple explanation of what this means in ${language}"
    }
  ],
  "recommendation": "Please see a doctor recommendation in ${language}"
}`;

    type MessageContent =
      | { type: "text"; text: string }
      | { type: "image_url"; image_url: { url: string } };

    const userContent: MessageContent[] = [];

    if (imageBase64) {
      userContent.push({
        type: "image_url",
        image_url: {
          url: `data:image/jpeg;base64,${imageBase64}`,
        },
      });
      userContent.push({
        type: "text",
        text: "Please analyze this medical report image. Identify and explain any abnormal values in simple language.",
      });
    } else {
      userContent.push({
        type: "text",
        text: `Please analyze this medical report:\n\n${reportText}`,
      });
    }

    const response = await openai.chat.completions.create({
      model: "gpt-5.4",
      max_completion_tokens: 2000,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userContent as string },
      ],
      response_format: { type: "json_object" },
    });

    const content = response.choices[0]?.message?.content;
    if (!content) {
      res.status(500).json({ error: "Failed to analyze report" });
      return;
    }

    const result = JSON.parse(content);
    res.json(result);
  } catch (err) {
    req.log.error({ err }, "Error analyzing report");
    res.status(500).json({ error: "Failed to analyze report. Please try again." });
  }
});

export default router;
