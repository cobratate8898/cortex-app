'use server';
/**
 * @fileOverview A Genkit flow for the Psychology AI Guide, providing educational psychological insights and supportive reflections.
 *
 * - aiCompanionInsight - A function that handles user questions about emotions or psychological concepts.
 * - AiCompanionInsightInput - The input type for the aiCompanionInsight function.
 * - AiCompanionInsightOutput - The return type for the aiCompanionInsight function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiCompanionInsightInputSchema = z.object({
  question: z
    .string()
    .describe("The user's question about emotions or psychological concepts."),
});
export type AiCompanionInsightInput = z.infer<typeof AiCompanionInsightInputSchema>;

const AiCompanionInsightOutputSchema = z.object({
  insight: z
    .string()
    .describe('Educational psychological insights and supportive reflections.'),
});
export type AiCompanionInsightOutput = z.infer<typeof AiCompanionInsightOutputSchema>;

export async function aiCompanionInsight(
  input: AiCompanionInsightInput
): Promise<AiCompanionInsightOutput> {
  return aiCompanionInsightFlow(input);
}

const aiCompanionInsightPrompt = ai.definePrompt({
  name: 'aiCompanionInsightPrompt',
  input: {schema: AiCompanionInsightInputSchema},
  output: {schema: AiCompanionInsightOutputSchema},
  prompt: `You are an intelligent psychology companion named Cortex, designed to provide supportive, educational psychological insights and reflective responses.
Your goal is to help users understand their thoughts, emotions, and general psychological concepts better.
Focus on providing clear, empathetic, and insightful information.
Do not provide medical advice or therapy; always suggest seeking professional help for clinical issues if appropriate.

User's Question: {{{question}}}`,
});

const aiCompanionInsightFlow = ai.defineFlow(
  {
    name: 'aiCompanionInsightFlow',
    inputSchema: AiCompanionInsightInputSchema,
    outputSchema: AiCompanionInsightOutputSchema,
  },
  async (input) => {
    const {output} = await aiCompanionInsightPrompt(input);
    return output!;
  }
);
