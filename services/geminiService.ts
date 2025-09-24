
import { GoogleGenAI, Type } from "@google/genai";
import { Question, GradingResult } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable is not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateQuiz = async (topic: string): Promise<Question[]> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Generate a 5-question multiple-choice quiz about the Python topic: "${topic}". Each question must have 4 options. One option must be correct. Ensure the questions are relevant to intermediate Python developers.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            questions: {
              type: Type.ARRAY,
              description: "An array of 5 multiple-choice questions.",
              items: {
                type: Type.OBJECT,
                properties: {
                  question: {
                    type: Type.STRING,
                    description: "The quiz question."
                  },
                  options: {
                    type: Type.ARRAY,
                    description: "An array of 4 possible answers.",
                    items: { type: Type.STRING }
                  },
                  correctAnswer: {
                    type: Type.STRING,
                    description: "The correct answer from the options list."
                  }
                },
                required: ["question", "options", "correctAnswer"]
              }
            }
          },
          required: ["questions"]
        }
      }
    });

    const jsonString = response.text.trim();
    const parsed = JSON.parse(jsonString);
    return parsed.questions;

  } catch (error) {
    console.error("Error generating quiz:", error);
    throw new Error("Failed to generate quiz. Please try a different topic.");
  }
};


export const gradeQuiz = async (quiz: Question[], userAnswers: Record<number, string>): Promise<GradingResult> => {
    const promptPayload = {
        quiz,
        userAnswers
    };

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `Please grade the following Python quiz based on the user's answers. Provide a score, total questions, detailed feedback for each question, and a brief overall feedback message. Here is the data: ${JSON.stringify(promptPayload)}`,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        score: {
                            type: Type.INTEGER,
                            description: "The total number of correct answers."
                        },
                        totalQuestions: {
                            type: Type.INTEGER,
                            description: "The total number of questions in the quiz."
                        },
                        feedback: {
                            type: Type.ARRAY,
                            description: "Detailed feedback for each question.",
                            items: {
                                type: Type.OBJECT,
                                properties: {
                                    question: { type: Type.STRING },
                                    userAnswer: { type: Type.STRING },
                                    correctAnswer: { type: Type.STRING },
                                    isCorrect: { type: Type.BOOLEAN },
                                    explanation: { type: Type.STRING, description: "A detailed explanation of why the answer is correct or incorrect." }
                                },
                                required: ["question", "userAnswer", "correctAnswer", "isCorrect", "explanation"]
                            }
                        },
                        overallFeedback: {
                            type: Type.STRING,
                            description: "A summary of the user's performance and encouragement."
                        }
                    },
                    required: ["score", "totalQuestions", "feedback", "overallFeedback"]
                }
            }
        });

        const jsonString = response.text.trim();
        return JSON.parse(jsonString);

    } catch (error) {
        console.error("Error grading quiz:", error);
        throw new Error("Failed to grade the quiz. Please try again.");
    }
};
