import { readQuotes, saveQuotes, generateId } from "../../utils/quotes";

export default defineEventHandler(async (event) => {
  try {
    const body = await readBody(event);
    const quotes = readQuotes();

    if (!body.shipName || !body.client || !body.reference) {
      throw new Error("Missing required fields");
    }

    const newQuote = {
      id: generateId(quotes),
      shipName: body.shipName,
      client: body.client,
      reference: body.reference,
      location: body.location || "",
      status: body.status || "pending",
      amount: parseFloat(body.amount) || 0,
      currency: body.currency || "USD",
      description: body.description || "",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    quotes.push(newQuote);
    saveQuotes(quotes);

    return {
      success: true,
      data: newQuote,
      message: "Quote created successfully",
    };
  } catch (error: any) {
    return {
      success: false,
      error: error.message,
    };
  }
});
