import { callGeminiJson, callGeminiText } from "@/lib/gemini";

export type AiProvider = "gemini" | "upstage";

type AiCallOptions = {
  temperature?: number;
  maxOutputTokens?: number;
  responseMimeType?: string;
  responseSchema?: unknown;
  allowPartial?: boolean;
};

export function getAiProvider(): AiProvider {
  return "gemini";
}

export function hasAiApiKey(_provider = getAiProvider()) {
 return !!process.env.PORTAL_USAGE_TOKEN
}
export async function callAiText(prompt:string, options?:AiCallOptions) {
 return callGeminiText(prompt,options)
}
export async function callAiJson<T>(prompt:string,fallback:T,options?:AiCallOptions) {
 return callGeminiJson(prompt,fallback,options)
}
