import Groq from "groq-sdk";

const apiKey = import.meta.env.VITE_GROQ_API_KEY;

if (!apiKey) {
  console.warn('Groq API key not found. AI features will be disabled.');
}

const groq = apiKey ? new Groq({ apiKey, dangerouslyAllowBrowser: true }) : null;

export const explainPrescription = async (prescription: {
  diagnosis: string;
  medicines: Array<{
    name: string;
    dosage: string;
    frequency: string;
    duration: string;
  }>;
  instructions?: string;
}) => {
  if (!groq) {
    throw new Error('Groq API key not configured');
  }

  const prompt = `You are a medical AI assistant helping patients understand their prescriptions in simple, easy-to-understand language.

Diagnosis: ${prescription.diagnosis}

Medicines prescribed:
${prescription.medicines.map((m, i) => `${i + 1}. ${m.name} ${m.dosage} - ${m.frequency} for ${m.duration}`).join('\n')}

Doctor's Instructions: ${prescription.instructions || 'None'}

Please provide:
1. A simple explanation of each medicine (what it does, why it's prescribed, how to take it)
2. Important precautions or side effects to watch for
3. Lifestyle recommendations during treatment
4. Preventive advice for the future

Keep the language simple, friendly, and easy to understand for a non-medical person. Use emojis where appropriate to make it engaging.`;

  try {
    const chatCompletion = await groq.chat.completions.create({
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
      model: "llama-3.3-70b-versatile",
      temperature: 0.7,
      max_tokens: 2048,
    });

    return chatCompletion.choices[0]?.message?.content || "No response generated";
  } catch (error) {
    console.error('Groq API error:', error);
    throw new Error('Failed to generate AI explanation');
  }
};

export const askMedicalQuestion = async (question: string) => {
  if (!groq) {
    throw new Error('Groq API key not configured');
  }

  const prompt = `You are a helpful medical AI assistant. A patient is asking you a health-related question. 
Provide a clear, accurate, and easy-to-understand answer. Always remind them to consult with their doctor for personalized medical advice.

Patient's Question: ${question}

Please provide a helpful response.`;

  try {
    const chatCompletion = await groq.chat.completions.create({
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
      model: "llama-3.3-70b-versatile",
      temperature: 0.7,
      max_tokens: 1024,
    });

    return chatCompletion.choices[0]?.message?.content || "No response generated";
  } catch (error) {
    console.error('Groq API error:', error);
    throw new Error('Failed to get AI response');
  }
};
