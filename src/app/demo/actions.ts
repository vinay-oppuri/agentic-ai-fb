"use server";

import { z } from "zod";
import { generateStartupInsights } from "@/ai/flows/generate-startup-insights";

const schema = z.object({
  startupIdea: z.string().min(10, "Please describe your startup idea in at least 10 characters."),
});

export async function getStartupInsights(prevState: any, formData: FormData) {
  const validatedFields = schema.safeParse({
    startupIdea: formData.get("startupIdea"),
  });

  if (!validatedFields.success) {
    return {
      message: "Validation failed",
      errors: validatedFields.error.flatten().fieldErrors,
      data: null,
    };
  }

  try {
    const result = await generateStartupInsights({ startupIdea: validatedFields.data.startupIdea });
    return {
      message: "Success",
      errors: null,
      data: result,
    };
  } catch (error) {
    console.error("AI Error:", error);
    return {
      message: "An error occurred while generating insights. Please try again.",
      errors: null,
      data: null,
    };
  }
}
