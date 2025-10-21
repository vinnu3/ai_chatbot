import { streamText, convertToModelMessages } from "ai";
import { google } from "@ai-sdk/google";

export const runtime = "edge";

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();

    const modelMessages = convertToModelMessages(messages);
    const result = await streamText({
      model: google("gemini-2.5-flash"),
      messages: modelMessages,
    });

    const resp = result.toUIMessageStreamResponse();
    return resp;
  } catch (error) {
    console.error("An error occurred:", error);
    return new Response("An error occurred while processing your request.", {
      status: 500,
    });
  }
}
