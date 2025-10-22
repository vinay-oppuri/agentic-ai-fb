'use server';

/**
 * @fileOverview A flow for summarizing abstracts using GenAI.
 *
 * - summarizeAbstract - A function that summarizes the provided abstract.
 * - SummarizeAbstractInput - The input type for the summarizeAbstract function.
 * - SummarizeAbstractOutput - The return type for the summarizeAbstract function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeAbstractInputSchema = z.object({
  abstractText: z
    .string()
    .describe('The abstract text to be summarized.'),
});
export type SummarizeAbstractInput = z.infer<typeof SummarizeAbstractInputSchema>;

const SummarizeAbstractOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the abstract.'),
});
export type SummarizeAbstractOutput = z.infer<typeof SummarizeAbstractOutputSchema>;

export async function summarizeAbstract(input: SummarizeAbstractInput): Promise<SummarizeAbstractOutput> {
  return summarizeAbstractFlow(input);
}

const summarizeAbstractPrompt = ai.definePrompt({
  name: 'summarizeAbstractPrompt',
  input: {schema: SummarizeAbstractInputSchema},
  output: {schema: SummarizeAbstractOutputSchema},
  prompt: `Summarize the following abstract in a concise manner:\n\n{{{abstractText}}}`,
});

const summarizeAbstractFlow = ai.defineFlow(
  {
    name: 'summarizeAbstractFlow',
    inputSchema: SummarizeAbstractInputSchema,
    outputSchema: SummarizeAbstractOutputSchema,
  },
  async input => {
    const {output} = await summarizeAbstractPrompt(input);
    return output!;
  }
);
