import { readQuotes, saveQuotes } from "../../../utils/quotes";

export default defineEventHandler(async (event) => {
  try {
    const id = parseInt(event.context.params?.id || "0");
    const body = await readBody(event);
    const quotes = readQuotes();
    const quoteIndex = quotes.findIndex((q) => q.id === id);

    if (quoteIndex === -1) {
      throw new Error("Quote not found");
    }

    const updatedQuote = {
      ...quotes[quoteIndex],
      ...body,
      updatedAt: new Date().toISOString(),
    };

    quotes[quoteIndex] = updatedQuote;
    saveQuotes(quotes);

    return {
      success: true,
      data: updatedQuote,
      message: "Quote updated successfully",
    };
  } catch (error: any) {
    return {
      success: false,
      error: error.message,
    };
  }
});
