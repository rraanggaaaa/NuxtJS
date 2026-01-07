import { readQuotes } from "../../../utils/quotes";

export default defineEventHandler(async (event) => {
  try {
    const id = parseInt(event.context.params?.id || "0");
    const quotes = readQuotes();
    const quote = quotes.find((q) => q.id === id);

    if (!quote) {
      throw new Error("Quote not found");
    }

    return {
      success: true,
      data: quote,
    };
  } catch (error: any) {
    return {
      success: false,
      error: error.message,
    };
  }
});
