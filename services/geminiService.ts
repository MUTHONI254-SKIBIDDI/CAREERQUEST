
import { GoogleGenAI, Type } from "@google/genai";
import { LessonQuestion, MedicineCase, BriefingContent } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const getAgeGroupInstruction = (age: number) => {
  if (age <= 8) return "Target Audience: Kids (5-8). Use very short sentences and basic words. Focus on simple 'how-to' steps like 'First, press this button'.";
  if (age <= 13) return "Target Audience: Pre-teens (9-13). Use simple but professional words. Focus on clear steps and what each tool does.";
  return "Target Audience: Teenagers (14-18). Use clear English. Focus on the 'why' and 'how' of professional skills.";
};

export const generateBriefing = async (career: string, levelTitle: string, age: number): Promise<BriefingContent> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are making a virtual lesson for a ${age}-year-old to learn about being a ${career}. 
                 The topic is "${levelTitle}".
                 ${getAgeGroupInstruction(age)}
                 The video should TEACH them exactly how to use a specific skill or tool.
                 Keep English VERY SIMPLE. No complex jargon.
                 Provide a "Video Script" with 4 short parts that walk them through the skill.
                 List 2 tools or skills used in this lesson with super easy explanations.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            videoTitle: { type: Type.STRING },
            script: { type: Type.ARRAY, items: { type: Type.STRING } },
            visualDescription: { type: Type.STRING },
            equipmentFocus: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  description: { type: Type.STRING },
                  emoji: { type: Type.STRING }
                }
              }
            }
          },
          required: ["videoTitle", "script", "visualDescription", "equipmentFocus"]
        }
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    return {
      videoTitle: "How to use your gear in " + career,
      script: ["Step 1: Get your tools ready.", "Step 2: Turn on the main power.", "Step 3: Follow the instructions on screen.", "You are doing great!"],
      visualDescription: "A high-tech digital workspace.",
      equipmentFocus: [{ name: "Master Console", description: "The main screen where you do all your work.", emoji: "🖥️" }]
    };
  }
};

export const generateMedicineCase = async (levelTitle: string, age: number): Promise<MedicineCase> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Make a hospital case for a ${age}-year-old student doctor. The lesson they just watched was "${levelTitle}". 
                 ${getAgeGroupInstruction(age)}
                 The scenario should be a direct test of what was taught.
                 Use very simple English.
                 Action choices: check_heart, take_temp, give_fluids, surgery, bandage.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            id: { type: Type.STRING },
            patientName: { type: Type.STRING },
            patientEmoji: { type: Type.STRING },
            symptoms: { type: Type.STRING },
            vitalSigns: {
              type: Type.OBJECT,
              properties: {
                temp: { type: Type.STRING },
                pulse: { type: Type.STRING },
                bp: { type: Type.STRING }
              }
            },
            correctActionId: { type: Type.STRING },
            explanation: { type: Type.STRING },
            distractors: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          },
          required: ["patientName", "patientEmoji", "symptoms", "vitalSigns", "correctActionId", "explanation"]
        }
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    return {
      id: 'case-fallback',
      patientName: 'Sam',
      patientEmoji: '🤒',
      symptoms: 'Sam feels hot and has a headache.',
      vitalSigns: { temp: '102°F', pulse: 'Fast', bp: 'Normal' },
      correctActionId: 'take_temp',
      explanation: 'Checking the temperature helps us see how hot they are.',
      distractors: ['bandage', 'surgery', 'give_fluids']
    };
  }
};

export const generateLessonContent = async (careerName: string, levelTitle: string, age: number): Promise<LessonQuestion[]> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Generate 3 EASY questions for a ${age}-year-old about ${careerName} for the level "${levelTitle}". 
                 ${getAgeGroupInstruction(age)}
                 The questions should QUIZ them on what they just learned in the virtual lesson.
                 Keep English VERY simple. No trick questions.
                 Explain why each answer is right clearly.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              scenario: { type: Type.STRING },
              question: { type: Type.STRING },
              options: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              },
              correctAnswer: { type: Type.INTEGER },
              explanation: { type: Type.STRING }
            },
            required: ["id", "scenario", "question", "options", "correctAnswer", "explanation"]
          }
        }
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    return [
      {
        id: 'fallback-1',
        scenario: 'You just finished the lesson on ' + careerName,
        question: 'What is the most important first step?',
        options: ['Check your gear', 'Ask for help', 'Wait for a sign', 'Go home'],
        correctAnswer: 0,
        explanation: 'Always make sure your tools are ready before you start!'
      }
    ];
  }
};

export const getAIHint = async (career: string, question: string, scenario: string, age: number): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `A ${age}-year-old student is learning about ${career}. 
                 Context: "${question}"
                 Scenario: "${scenario}"
                 The student is stuck. Give a super simple, 1-sentence hint (max 10 words).`,
    });
    return response.text || "Think about the tools you just learned about!";
  } catch (error) {
    return "Think about the main goal!";
  }
};
