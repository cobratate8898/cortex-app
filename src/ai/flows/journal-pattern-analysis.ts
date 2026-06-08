'use server';
/**
 * @fileOverview This file implements a Genkit flow for analyzing user journal entries
 * to identify recurring emotional themes and behavioral patterns, and generates a visual metaphor.
 *
 * - journalPatternAnalysis - A function that handles the journal entry analysis process.
 * - JournalPatternAnalysisInput - The input type for the journalPatternAnalysis function.
 * - JournalPatternAnalysisOutput - The return type for the journalPatternAnalysis function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const JournalEntrySchema = z.object({
  id: z.string().optional().describe('Optional unique identifier for the journal entry.'),
  timestamp: z.string().optional().describe('Optional timestamp of when the entry was made. Example: "2023-10-26T10:00:00Z".'),
  content: z.string().describe('The content of the journal entry.'),
});

const JournalPatternAnalysisInputSchema = z.object({
  journalEntries: z.array(JournalEntrySchema).min(1).describe('An array of journal entries for analysis.'),
});
export type JournalPatternAnalysisInput = z.infer<typeof JournalPatternAnalysisInputSchema>;

const JournalPatternAnalysisOutputSchema = z.object({
  summary: z.string().describe('A general summary of the patterns and themes identified.'),
  emotionalThemes: z.array(z.string()).describe('A list of recurring emotional themes found in the journal entries.'),
  behavioralPatterns: z.array(z.string()).describe('A list of recurring behavioral patterns found in the journal entries.'),
  visualMetaphor: z.string().describe('A detailed prompt for an abstract image generator that represents the current mood and themes (e.g., "A swirling vortex of cool blues and sharp orange sparks").'),
});
export type JournalPatternAnalysisOutput = z.infer<typeof JournalPatternAnalysisOutputSchema>;

const prompt = ai.definePrompt({
  name: 'journalPatternAnalysisPrompt',
  input: {schema: JournalPatternAnalysisInputSchema},
  output: {schema: JournalPatternAnalysisOutputSchema},
  prompt: `You are an AI assistant specialized in psychological analysis of personal journal entries.
Your task is to review a series of journal entries and identify recurring emotional themes and behavioral patterns.
Additionally, create a "Visual Metaphor" — a description of an abstract piece of art that represents the emotional state of these entries.

Journal Entries to Analyze:
{{#each journalEntries}}
Entry {{inc @index}} ({{this.timestamp}}):
{{{this.content}}}
---
{{/each}}

Based on the entries above:
1. Provide a concise summary.
2. Identify the key emotional themes.
3. Identify behavioral patterns.
4. Describe a "Visual Metaphor" for an abstract painting. Use artistic terms like colors, textures, and composition to represent the feelings found in the text.`,
});

const journalPatternAnalysisFlow = ai.defineFlow(
  {
    name: 'journalPatternAnalysisFlow',
    inputSchema: JournalPatternAnalysisInputSchema,
    outputSchema: JournalPatternAnalysisOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

export async function journalPatternAnalysis(input: JournalPatternAnalysisInput): Promise<JournalPatternAnalysisOutput> {
  return journalPatternAnalysisFlow(input);
}
