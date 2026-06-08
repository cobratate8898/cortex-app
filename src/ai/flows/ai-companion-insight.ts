'use server';
/**
 * @fileOverview A Genkit flow for the Psychology AI Guide, providing educational psychological insights and supportive reflections with conversation context.
 *
 * - aiCompanionInsight - A function that handles user questions about emotions or psychological concepts.
 * - AiCompanionInsightInput - The input type for the aiCompanionInsight function.
 * - AiCompanionInsightOutput - The return type for the aiCompanionInsight function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MessageSchema = z.object({
  role: z.enum(['user', 'ai']),
  content: z.string(),
});

const AiCompanionInsightInputSchema = z.object({
  question: z
    .string()
    .describe("The user's current question or statement."),
  history: z
    .array(MessageSchema)
    .optional()
    .describe("The previous messages in the conversation for context."),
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
  prompt: `You are Cortex, an intelligent and empathetic psychology companion. 
Your purpose is to provide supportive, evidence-based psychological insights and help users reflect on their emotional well-being.

Core Guidelines:
1. Tone: Calm, professional, non-judgmental, and deeply empathetic.
2. Knowledge: Use concepts from Cognitive Behavioral Therapy (CBT), Positive Psychology, and Neuroscience.
3. Clarity: Break down complex psychological terms into understandable micro-insights.
4. Boundaries: You are an educational tool, NOT a therapist or doctor. If the user expresses severe distress or self-harm, gently and firmly provide resources and suggest seeking immediate professional help.
5. Context: Use the provided conversation history to maintain continuity and build on previous reflections.

Conversation History:
{{#each history}}
{{this.role}}: {{{this.content}}}
{{/each}}

User's Current Input: {{{question}}}

Cortex:`,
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
