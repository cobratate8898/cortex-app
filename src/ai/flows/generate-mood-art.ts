'use server';
/**
 * @fileOverview A Genkit flow for generating abstract "Mood Art" based on a visual metaphor.
 *
 * - generateMoodArt - A function that generates an image using Imagen.
 * - MoodArtInput - The input type for the generateMoodArt function.
 * - MoodArtOutput - The return type for the generateMoodArt function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MoodArtInputSchema = z.object({
  prompt: z.string().describe('The visual metaphor or description to turn into art.'),
});
export type MoodArtInput = z.infer<typeof MoodArtInputSchema>;

const MoodArtOutputSchema = z.object({
  imageUrl: z.string().describe('The data URI of the generated image.'),
});
export type MoodArtOutput = z.infer<typeof MoodArtOutputSchema>;

export async function generateMoodArt(input: MoodArtInput): Promise<MoodArtOutput> {
  return generateMoodArtFlow(input);
}

const generateMoodArtFlow = ai.defineFlow(
  {
    name: 'generateMoodArtFlow',
    inputSchema: MoodArtInputSchema,
    outputSchema: MoodArtOutputSchema,
  },
  async (input) => {
    const { media } = await ai.generate({
      model: 'googleai/imagen-4.0-fast-generate-001',
      prompt: `Abstract expressive oil painting, digital art, high resolution, emotive textures: ${input.prompt}`,
    });

    if (!media || !media.url) {
      throw new Error('Failed to generate mood art');
    }

    return {
      imageUrl: media.url,
    };
  }
);
