import { NextResponse } from "next/server";
import { generateObject } from "ai";
import { createGoogle } from "@ai-sdk/google";
import { z } from "zod";

export interface AICommandResponse {
  action:
    | "ADD_TO_CART"
    | "FILL_GOV_FORM"
    | "FILL_CLINIC_FORM"
    | "FILL_BANK_FORM"
    | "NAVIGATE"
    | "SET_THEME"
    | "SET_ACCESSIBILITY_MODE"
    | "EXPLAIN";
  payload?: Record<string, any>;
  navigatePath?: string;
  speechResponse: string;
  signText: string;
}

const commandSchema = z.object({
  action: z.enum([
    "ADD_TO_CART",
    "FILL_GOV_FORM",
    "FILL_CLINIC_FORM",
    "FILL_BANK_FORM",
    "NAVIGATE",
    "SET_THEME",
    "SET_ACCESSIBILITY_MODE",
    "EXPLAIN",
  ]),
  payload: z.record(z.string(), z.any()).optional(),
  navigatePath: z.string().optional(),
  speechResponse: z.string(),
  signText: z.string(),
});

export async function POST(req: Request) {
  try {
    const { prompt, currentPath } = await req.json();
    if (!prompt || typeof prompt !== "string") {
      return NextResponse.json({ error: "Prompt is required" }, { status: 400 });
    }

    const apiKey =
      process.env.GOOGLE_GENERATIVE_AI_API_KEY ||
      process.env.GEMINI_API_KEY;

    if (apiKey) {
      try {
        const googleProvider = createGoogle({ apiKey });

        const { object } = await generateObject({
          model: googleProvider("gemini-2.0-flash"),
          schema: commandSchema,
          system: `You are Ikiraro Access AI, an accessibility automation agent for web applications.
Given a user command (spoken, typed, or signed in ASL), translate it into a structured JSON execution action.

Action Guidelines:
- "ADD_TO_CART": { productId: "p01" | "p02" | "p06" | "p08" | "p11" | "p15", quantity: number }, set navigatePath to "/checkout".
- "FILL_GOV_FORM": { fullName: string, nin: string, district: string, phone: string }, set navigatePath to "/gov".
- "FILL_CLINIC_FORM": { patientName: string, symptoms: string, preferredTime: string }, set navigatePath to "/clinic".
- "FILL_BANK_FORM": { recipientName: string, accountNumber: string, amount: number, memo?: string }, set navigatePath to "/bank".
- "NAVIGATE": Set navigatePath to "/" | "/gov" | "/learn" | "/checkout" | "/clinic" | "/bank".
- "SET_THEME": { theme: "dark" | "light" }.
- "SET_ACCESSIBILITY_MODE": { mode: "standard" | "visual-first" | "audio-first" }.
- "EXPLAIN": General response or answer.

Always provide concise, warm speechResponse (for TTS speaker) and clear signText (for 3D ASL sign language avatar).`,
          prompt: `Current route: ${currentPath || "/"}. User command: "${prompt}"`,
        });

        return NextResponse.json(object);
      } catch (e) {
        console.warn("Gemini Vercel AI SDK call failed, falling back to local NLP parser:", e);
      }
    }

    // Local Rule-Based NLP Parser (Fallback)
    const lower = prompt.toLowerCase().trim();

    if (lower.includes("buy") || lower.includes("cart") || lower.includes("order") || lower.includes("tee") || lower.includes("hoodie")) {
      let pId = "p01";
      let pName = "Specimen Tee";
      if (lower.includes("hoodie")) {
        pId = "p02";
        pName = "Lab Hoodie";
      } else if (lower.includes("flask") || lower.includes("bottle")) {
        pId = "p06";
        pName = "Vacuum Flask";
      }

      return NextResponse.json<AICommandResponse>({
        action: "ADD_TO_CART",
        payload: { productId: pId, productName: pName, quantity: 1 },
        navigatePath: "/checkout",
        speechResponse: `Added ${pName} to your shopping cart and opened checkout.`,
        signText: `Added ${pName} to shopping cart.`,
      });
    }

    if (lower.includes("id") || lower.includes("passport") || lower.includes("government") || lower.includes("renew")) {
      return NextResponse.json<AICommandResponse>({
        action: "FILL_GOV_FORM",
        payload: {
          fullName: "Jean-Luc Nkurunziza",
          nin: "1 1990 8 0012345 0 12",
          district: "Kigali City, Gasabo District",
          phone: "+250 788 123 456",
        },
        navigatePath: "/gov",
        speechResponse: "Populated your National ID renewal form on the government portal.",
        signText: "Filled National ID renewal application form.",
      });
    }

    if (lower.includes("doctor") || lower.includes("appointment") || lower.includes("clinic") || lower.includes("fever")) {
      return NextResponse.json<AICommandResponse>({
        action: "FILL_CLINIC_FORM",
        payload: {
          patientName: "Marie-Claire Uwase",
          symptoms: "Fever and sore throat for 2 days",
          preferredTime: "Today at 2:30 PM",
        },
        navigatePath: "/clinic",
        speechResponse: "Scheduled telehealth consultation request with Dr. Mukamana.",
        signText: "Booked virtual appointment with Dr. Mukamana.",
      });
    }

    if (lower.includes("bank") || lower.includes("wire") || lower.includes("transfer") || lower.includes("send") || lower.includes("dollar")) {
      return NextResponse.json<AICommandResponse>({
        action: "FILL_BANK_FORM",
        payload: {
          recipientName: "Kigali Solar Tech Ltd",
          accountNumber: "RW76 0001 2345 6789 0001",
          amount: 200,
          memo: "Solar equipment invoice #2026",
        },
        navigatePath: "/bank",
        speechResponse: "Filled two hundred dollar wire transfer form for Kigali Solar Tech.",
        signText: "Filled 200 dollar wire transfer to Kigali Solar Tech.",
      });
    }

    if (lower.includes("dark mode")) {
      return NextResponse.json<AICommandResponse>({
        action: "SET_THEME",
        payload: { theme: "dark" },
        speechResponse: "Switched interface to dark mode.",
        signText: "Switched to dark theme.",
      });
    }
    if (lower.includes("light mode")) {
      return NextResponse.json<AICommandResponse>({
        action: "SET_THEME",
        payload: { theme: "light" },
        speechResponse: "Switched interface to light mode.",
        signText: "Switched to light theme.",
      });
    }

    return NextResponse.json<AICommandResponse>({
      action: "EXPLAIN",
      speechResponse: `I received your command: "${prompt}". You can ask me to buy products, fill out forms, or switch themes.`,
      signText: prompt,
    });
  } catch (error) {
    console.error("AI Command Route error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
