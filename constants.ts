/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import { ShopItem } from "./types";

export const SHOP_ITEMS: ShopItem[] = [
  { id: "party_hat", name: "Party Hat", price: 100, icon: "🎉" },
  { id: "cool_shades", name: "Cool Shades", price: 250, icon: "😎" },
  { id: "cowboy_hat", name: "Cowboy Hat", price: 500, icon: "🤠" },
  { id: "top_hat", name: "Top Hat", price: 1000, icon: "🎩" },
  { id: "crown", name: "Royal Crown", price: 2500, icon: "👑" },
];

export const GOOGLE_COLORS = [
  { hex: "#FFFFFF", name: "White" },
  { hex: "#1A73E8", name: "Blue" },
  { hex: "#EA4335", name: "Red" },
  { hex: "#FBBC04", name: "Yellow" },
  { hex: "#34A853", name: "Green" },
];

export const EVOLUTION_GOAL = 10;
export const TOTAL_SECONDS_TO_EVOLVE = 120;
export const XP_BASE_REQUIREMENT = 100;
export const XP_GROWTH_FACTOR = 1.25;

export const calculateXpRequiredForLevel = (level: number): number => {
  // XP required to pass the current level (e.g. at lvl 1, you need 100XP to reach lvl 2)
  // It gets bigger with each level
  return Math.floor(XP_BASE_REQUIREMENT * level * XP_GROWTH_FACTOR);
};
