import { readQuotes, saveQuotes } from "../../../utils/quotes";

export default defineEventHandler(async (event) => {
  try {
    const id = parseInt(event.context.params?.id || "0");
    const quotes = readQuotes();
    const quoteIndex = quotes.findIndex((q) => q.id === id);

    if (quoteIndex === -1) {
      throw new Error("Quote not found");
    }

    const deletedQuote = quotes.splice(quoteIndex, 1)[0];
    saveQuotes(quotes);

    return {
      success: true,
      data: deletedQuote,
      message: "Quote deleted successfully",
    };
  } catch (error: any) {
    return {
      success: false,
      error: error.message,
    };
  }
});
