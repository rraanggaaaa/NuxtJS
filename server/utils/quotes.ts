import fs from "fs";
import path from "path";

export interface Quote {
  id: number;
  shipName: string;
  client: string;
  reference: string;
  location: string;
  status: "pending" | "approved" | "rejected";
  amount: number;
  currency: string;
  description: string;
  createdAt: string;
  updatedAt: string;
}

const dataPath = path.join(process.cwd(), "server/data/quotes.json");

export const readQuotes = (): Quote[] => {
  try {
    const data = fs.readFileSync(dataPath, "utf-8");
    return JSON.parse(data);
  } catch (error) {
    console.error("Error reading quotes:", error);
    return [];
  }
};

export const saveQuotes = (quotes: Quote[]): void => {
  try {
    fs.writeFileSync(dataPath, JSON.stringify(quotes, null, 2), "utf-8");
  } catch (error) {
    console.error("Error saving quotes:", error);
    throw error;
  }
};

export const generateId = (quotes: Quote[]): number => {
  if (quotes.length === 0) return 1;
  return Math.max(...quotes.map((q) => q.id)) + 1;
};
