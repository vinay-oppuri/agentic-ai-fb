'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating startup insights based on a user-provided startup idea.
 *
 * - generateStartupInsights - A function that takes a startup idea as input and returns AI-generated insights.
 * - GenerateStartupInsightsInput - The input type for the generateStartupInsights function.
 * - GenerateStartupInsightsOutput - The return type for the generateStartupInsights function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateStartupInsightsInputSchema = z.object({
  startupIdea: z
    .string()
    .describe('A brief description of the startup idea.'),
});
export type GenerateStartupInsightsInput = z.infer<typeof GenerateStartupInsightsInputSchema>;

const GenerateStartupInsightsOutputSchema = z.object({
  marketAnalysis: z
    .string()
    .describe('An analysis of the potential market for the startup.'),
  competitorAnalysis: z
    .string()
    .describe('An analysis of potential competitors in the market.'),
  keyInsights: z
    .string()
    .describe('Key insights and opportunities for the startup.'),
});
export type GenerateStartupInsightsOutput = z.infer<typeof GenerateStartupInsightsOutputSchema>;

export async function generateStartupInsights(
  input: GenerateStartupInsightsInput
): Promise<GenerateStartupInsightsOutput> {
  return generateStartupInsightsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateStartupInsightsPrompt',
  input: {schema: GenerateStartupInsightsInputSchema},
  output: {schema: GenerateStartupInsightsOutputSchema},
  prompt: `You are an AI-powered research assistant specializing in market and competitor intelligence. Based on the following startup idea, generate relevant insights and sample data, showcasing the system's ability to provide automated analysis.\n\nStartup Idea: {{{startupIdea}}}\n\nConsider the market landscape, potential competitors, and key opportunities for the startup. Provide structured outputs in the form of market analysis, competitor analysis, and key insights.\n\nEnsure the outputs are well-organized and easy to understand, suitable for presentation in a report or dashboard format.\n\nOutput should be structured as follows:\n{
  marketAnalysis: string, // An analysis of the potential market for the startup.
  competitorAnalysis: string, // An analysis of potential competitors in the market.
  keyInsights: string, // Key insights and opportunities for the startup.
}\n`,
});

const generateStartupInsightsFlow = ai.defineFlow(
  {
    name: 'generateStartupInsightsFlow',
    inputSchema: GenerateStartupInsightsInputSchema,
    outputSchema: GenerateStartupInsightsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
