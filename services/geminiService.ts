
import { GoogleGenAI, Type } from "@google/genai";
// FIX: Import Scene type to resolve 'Cannot find name 'Scene'' error.
import type { GameState, Scene } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
const model = 'gemini-2.5-flash';

const initialGameStateSchema = {
    type: Type.OBJECT,
    properties: {
        caseFile: {
            type: Type.OBJECT,
            properties: { title: { type: Type.STRING }, summary: { type: Type.STRING } },
            required: ['title', 'summary'],
            description: "The course module title and a summary of what will be learned (e.g., 'LLM101n: Building an Autoregressive Model')."
        },
        currentScene: {
            type: Type.OBJECT,
            properties: {
                description: { type: Type.STRING },
                choices: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.OBJECT,
                        properties: { id: { type: Type.STRING }, text: { type: Type.STRING } },
                        required: ['id', 'text']
                    }
                }
            },
            required: ['description', 'choices']
        },
        characters: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    name: { type: Type.STRING },
                    description: { type: Type.STRING },
                    relationship: { type: Type.STRING },
                    disposition: { type: Type.STRING }
                },
                required: ['name', 'description', 'relationship', 'disposition'],
                description: "List of Mentors, AI Tutors (like Feynman AI), or Peers."
            }
        },
        clues: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    id: { type: Type.STRING },
                    name: { type: Type.STRING },
                    description: { type: Type.STRING },
                    foundLocation: { type: Type.STRING }
                },
                required: ['id', 'name', 'description', 'foundLocation'],
                description: "Key concepts or insights (formerly clues) the student starts with."
            }
        }
    },
    required: ['caseFile', 'currentScene', 'characters']
};


export const startNewGame = async (language: 'ko' | 'en'): Promise<GameState> => {
    const context = `
    Context:
    "Introducing Eureka Labs. We are Eureka Labs and we are building a new kind of school that is AI native.
    How can we approach an ideal experience for learning something new? For example, in the case of physics one could imagine working through very high quality course materials together with Feynman, who is there to guide you every step of the way.
    The teacher designs the course materials, but they are supported, leveraged and scaled with an AI Teaching Assistant who is optimized to help guide the students through them.
    Our first product will be the world's obviously best AI course, LLM101n. This is an undergraduate-level class that guides the student through training their own AI, very similar to a smaller version of the AI Teaching Assistant itself.
    "
    `;

    const prompt = language === 'ko'
    ? `당신은 Eureka Labs의 AI 커리큘럼 설계자입니다. 플레이어는 LLM101n 코스(나만의 AI 만들기)를 수강하는 학생입니다.
    ${context}
    흥미로운 학습 시나리오를 한국어로 생성해주세요.
    1. 'caseFile': 코스 모듈 제목과 학습 목표 요약.
    2. 'characters': 3-4명의 멘토(예: 파인만 스타일의 AI, 엄격한 코드 리뷰어 AI, 열정적인 동료 등). 'disposition'은 교육 스타일(예: '격려하는', '분석적인').
    3. 'currentScene': 첫 번째 강의실이나 코딩 환경의 묘사.
    4. 선택지: 플레이어가 취할 수 있는 첫 학습 행동.
    출력은 반드시 지정된 JSON 형식이어야 합니다.`
    : `You are an AI Curriculum Designer for Eureka Labs. The player is a student enrolled in LLM101n (Building your own AI).
    ${context}
    Generate an interesting learning scenario in English.
    1. 'caseFile': Course module title and learning objective summary.
    2. 'characters': 3-4 Mentors/AI Tutors (e.g., a Feynman-like guide, a strict code reviewer, a supportive peer). 'disposition' is their teaching style (e.g., 'Encouraging', 'Socratic', 'Analytical').
    3. 'currentScene': Description of the initial classroom or virtual coding environment.
    4. Choices: First learning actions for the player.
    The output must be in the specified JSON format.`;


    const response = await ai.models.generateContent({
        model,
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: initialGameStateSchema,
            temperature: 0.8
        }
    });

    const data = JSON.parse(response.text);

    return {
        caseFile: data.caseFile,
        currentScene: data.currentScene,
        characters: data.characters,
        clues: data.clues || [],
        storyHistory: [],
        turnCount: 1,
        isGameOver: false,
        isGameWon: false,
        gameResult: ''
    };
};

const nextStateSchema = {
    type: Type.OBJECT,
    properties: {
        currentScene: {
            type: Type.OBJECT,
            properties: {
                description: { type: Type.STRING, description: "A detailed description of the outcome of the player's action and the current learning situation." },
                choices: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.OBJECT,
                        properties: { id: { type: Type.STRING }, text: { type: Type.STRING } },
                         required: ['id', 'text']
                    },
                    description: "2-4 action or dialogue choices for the player to continue learning."
                }
            },
             required: ['description', 'choices']
        },
        newClues: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    id: { type: Type.STRING },
                    name: { type: Type.STRING },
                    description: { type: Type.STRING },
                    foundLocation: { type: Type.STRING }
                },
                required: ['id', 'name', 'description', 'foundLocation']
            },
            description: "New 'Key Insights' or concepts mastered from this action."
        },
        updatedCharacters: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    name: { type: Type.STRING },
                    disposition: { type: Type.STRING }
                },
                required: ['name', 'disposition']
            },
            description: "Mentors whose teaching style or attitude has changed."
        },
        isGameWon: { type: Type.BOOLEAN, description: "Whether the player has successfully mastered the module/topic." },
        isGameOver: { type: Type.BOOLEAN, description: "Whether the session has ended (success or failure)." },
        gameResult: { type: Type.STRING, description: "If the game has ended, a description of the result (e.g., 'You built a working Transformer!')." }
    },
    required: ['currentScene', 'isGameOver', 'isGameWon', 'gameResult']
};

export const advanceStoryStream = async (currentState: GameState, playerChoice: string, language: 'ko' | 'en') => {
    const context = `Context: Eureka Labs AI Native School. Course: LLM101n. Goal: Learn to build AI.`;

    const prompt = language === 'ko' 
        ? `당신은 Eureka Labs의 AI 교육 시뮬레이터입니다.
        ${context}
        현재 상태: ${JSON.stringify(currentState)}.
        플레이어의 행동: '${playerChoice}'. 현재 턴: ${currentState.turnCount}.
        이 행동에 따라 학습 스토리를 한국어로 계속 진행해주세요.
        결과, 새로 얻은 '핵심 개념(Clues)', 다음 선택지를 포함한 JSON을 생성하세요.
        플레이어가 주제를 완전히 이해하고 과제를 해결하면 isGameWon과 isGameOver를 true로 설정하세요.
        응답은 반드시 지정된 JSON 형식이어야 합니다.`
        : `You are the Eureka Labs AI Education Simulator.
        ${context}
        Current State: ${JSON.stringify(currentState)}.
        Player Action: '${playerChoice}'. Current Turn: ${currentState.turnCount}.
        Continue the learning story in English based on this action.
        Generate a JSON object with the outcome, any newly discovered 'Key Insights (Clues)', and next choices.
        If the player fully understands the topic and solves the challenge, set isGameWon and isGameOver to true.
        The entire response must be in the specified JSON format.`;


    const responseStream = await ai.models.generateContentStream({
        model,
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: nextStateSchema,
            temperature: 0.7
        }
    });
    
    return responseStream;
};

export const getProfilingTip = async (currentState: GameState, language: 'ko' | 'en'): Promise<string> => {
    const prompt = language === 'ko'
        ? `당신은 Eureka Labs의 친절하고 똑똑한 AI 조교(Teaching Assistant)입니다. 학생이 학습 도중 막혔습니다.
        현재 게임 상태: ${JSON.stringify({ caseFile: currentState.caseFile, clues: currentState.clues, characters: currentState.characters, turnCount: currentState.turnCount })}
        
        학생이 현재 상황을 돌파하고 개념을 이해할 수 있도록 간결하고 실질적인 힌트를 한국어로 주세요. 정답을 바로 알려주기보다는 생각하는 방법을 유도하세요. 마크다운 없이 순수 텍스트로만 답변하세요.
        
        조언:`
        : `You are a brilliant and supportive AI Teaching Assistant at Eureka Labs. The student is stuck.
        Current Game State: ${JSON.stringify({ caseFile: currentState.caseFile, clues: currentState.clues, characters: currentState.characters, turnCount: currentState.turnCount })}
        
        Provide a concise, actionable hint in English to help the student understand the concept or solve the coding challenge. Guide their thinking rather than giving the answer directly. Answer in pure text only.
        
        Tip:`;


    const response = await ai.models.generateContent({
        model,
        contents: prompt,
        config: { temperature: 0.6 }
    });
    
    return response.text;
};

export const generateCaseContent = async (solvedCase: GameState, contentType: 'summary' | 'novel', language: 'ko' | 'en') => {
    let prompt = '';
    const context = "Eureka Labs LLM101n Course Record";

    if (contentType === 'summary') {
        prompt = language === 'ko'
            ? `이 완료된 학습 모듈의 기록을 바탕으로 공식 학습 요약 보고서를 한국어로 작성해주세요. 학습 목표, 멘토들의 피드백, 습득한 핵심 개념(단서), 그리고 최종 성과를 포함해야 합니다. 마크다운 없이 순수 텍스트로만 작성하세요.\n${context}: ${JSON.stringify(solvedCase)}`
            : `Based on this completed module record, write an official Course Summary Report in English. Include learning objectives, mentor feedback, key insights mastered (clues), and the final achievement. Do not use markdown. Pure text only.\n${context}: ${JSON.stringify(solvedCase)}`;
    } else {
        prompt = language === 'ko'
            ? `당신은 교육 에세이 작가입니다. 이 학습 경험을 바탕으로 '나의 AI 학습 여정'이라는 주제의 에세이/수기를 한국어로 작성해주세요. 학생의 시점에서 어려움을 극복하고 깨달음을 얻는 과정을 감동적으로 묘사하세요.\n${context}: ${JSON.stringify(solvedCase)}`
            : `You are an educational essayist. Write a 'Learning Memoir' short story in English based on this completed module. Narrate the student's perspective, focusing on the "Aha!" moments, the struggle with complex concepts, and the guidance of the AI Tutors.\n${context}: ${JSON.stringify(solvedCase)}`;
    }
        
    const responseStream = await ai.models.generateContentStream({
        model,
        contents: prompt,
        config: { temperature: 0.7 }
    });

    return responseStream;
};

export const generateSceneImage = async (sceneDescription: string): Promise<string> => {
    // Updated prompt for Eureka Labs aesthetic
    const prompt = `A futuristic, inspiring, and clean educational environment at Eureka Labs. The style should be high-tech, solarpunk, or modern minimal. Think 'Apple meets Sci-Fi University'. Soft lighting, holographic displays showing code or neural network visualizations. Students collaborating with AI avatars. No text. The scene is: "${sceneDescription}"`;

    try {
        const response = await ai.models.generateImages({
            model: 'imagen-4.0-generate-001',
            prompt: prompt,
            config: {
              numberOfImages: 1,
              outputMimeType: 'image/jpeg',
              aspectRatio: '16:9',
            },
        });

        if (response.generatedImages && response.generatedImages.length > 0) {
            const base64ImageBytes = response.generatedImages[0].image.imageBytes;
            return `data:image/jpeg;base64,${base64ImageBytes}`;
        } else {
            throw new Error("Image generation returned no images.");
        }
    } catch (error) {
        console.error("Image generation failed:", error);
        throw error;
    }
};
