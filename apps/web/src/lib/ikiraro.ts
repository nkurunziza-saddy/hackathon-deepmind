"use client";

import { createIkiraroClient } from "@ikiraro/sdk";

export const ikiraroClient = createIkiraroClient({
  sdk: {
    groqApiKey: process.env.NEXT_PUBLIC_GROQ_API_KEY ?? "",
  },
});

export const { useIkiraro } = ikiraroClient;

