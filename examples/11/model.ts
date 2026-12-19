export interface Message {
  role: "user" | "model";
  text: string;
}

export const MODEL = "gemini-2.5-flash";
