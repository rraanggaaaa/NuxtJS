import { readQuotes } from "../../utils/quotes";

export default defineEventHandler(async (event) => {
  try {
    const quotes = readQuotes();
    return {
      success: true,
      data: quotes,
      total: quotes.length,
    };
  } catch (error: any) {
    return {
      success: false,
      error: error.message,
    };
  }
});
