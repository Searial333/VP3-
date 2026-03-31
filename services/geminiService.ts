/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import { GoogleGenAI, Type } from "@google/genai";
import { PetData } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

export const generateChromeDino = async (name: string, baseColor: string): Promise<PetData> => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Generate a virtual pet profile for a Google Chrome Dino (T-Rex) named "${name}". 
    The dino is the classic pixelated character from the "No Internet" page. 
    Give it a unique personality (e.g., hyperactive runner, cactus-avoider, sleepy crawler).
    
    Requirements for responses:
    1. feed: Thank for the specific favorite treat (favoriteFood).
    2. play: Mention jumping over things or running fast.
    3. injured: Explain how they tripped over a cactus.
    4. nightmare: Describe a world with too many high-speed cacti or a "Connection Restored" screen.
    5. dream: MUST be in parentheses like "(dreaming about infinite deserts...)".
    6. facts: Dino facts or trivia about the 2014 Chrome Dino game.
    7. angry: Grumpy about lagging or being stuck.
    8. states: Short 8-bit style reactions.
    9. finalLegacy: A heartwarming ending message about the long run they've had together.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          species: { type: Type.STRING },
          traits: { type: Type.ARRAY, items: { type: Type.STRING } },
          adultTraits: { type: Type.ARRAY, items: { type: Type.STRING } },
          likes: { type: Type.ARRAY, items: { type: Type.STRING } },
          dislikes: { type: Type.ARRAY, items: { type: Type.STRING } },
          favoriteFood: { type: Type.STRING },
          favoriteActivity: { type: Type.STRING },
          nightmareDescription: { type: Type.STRING },
          babyColor: { type: Type.STRING },
          babySecondaryColor: { type: Type.STRING },
          adultColor: { type: Type.STRING },
          adultSecondaryColor: { type: Type.STRING },
          responses: {
            type: Type.OBJECT,
            properties: {
              feed: { type: Type.ARRAY, items: { type: Type.STRING } },
              play: { type: Type.ARRAY, items: { type: Type.STRING } },
              injured: { type: Type.ARRAY, items: { type: Type.STRING } },
              nightmare: { type: Type.ARRAY, items: { type: Type.STRING } },
              dream: { type: Type.ARRAY, items: { type: Type.STRING } },
              facts: { type: Type.ARRAY, items: { type: Type.STRING } },
              angry: { type: Type.ARRAY, items: { type: Type.STRING } },
              stateIdle: { type: Type.ARRAY, items: { type: Type.STRING } },
              stateHungry: { type: Type.ARRAY, items: { type: Type.STRING } },
              stateTired: { type: Type.ARRAY, items: { type: Type.STRING } },
              stateHappy: { type: Type.ARRAY, items: { type: Type.STRING } },
              stateSick: { type: Type.ARRAY, items: { type: Type.STRING } },
              stateScared: { type: Type.ARRAY, items: { type: Type.STRING } },
              finalLegacy: { type: Type.STRING },
            },
            required: [
              "feed",
              "play",
              "injured",
              "nightmare",
              "dream",
              "facts",
              "angry",
              "stateIdle",
              "stateHungry",
              "stateTired",
              "stateHappy",
              "stateSick",
              "stateScared",
              "finalLegacy",
            ],
          },
        },
        required: [
          "name",
          "species",
          "traits",
          "adultTraits",
          "likes",
          "dislikes",
          "favoriteFood",
          "favoriteActivity",
          "nightmareDescription",
          "babyColor",
          "babySecondaryColor",
          "adultColor",
          "adultSecondaryColor",
          "responses",
        ],
      },
    },
  });

  const data = response.text ? JSON.parse(response.text) : null;

  return {
    personality: data,
    stats: {
      hunger: 40,
      energy: 90,
      cleanliness: 100,
      love: 60,
    },
    // Use the user-selected baseColor
    babyColor: baseColor,
    babySecondaryColor: "#757575",
    adultColor: "url(#rainbowGradient)", // The requested Rainbow style
    adultSecondaryColor: "#f1f5f9",
    stage: "BABY",
    // Fix: Add missing properties required by PetData interface
    ownedAccessories: [],
    money: 0,
  };
};