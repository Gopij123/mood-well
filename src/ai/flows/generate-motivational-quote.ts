'use server';
/**
 * @fileOverview AI-powered motivational quote generator flow.
 *
 * - generateMotivationalQuote - A function that generates a motivational quote based on the user's mood.
 * - GenerateMotivationalQuoteInput - The input type for the generateMotivationalQuote function.
 * - GenerateMotivationalQuoteOutput - The return type for the generateMotivationalQuote function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateMotivationalQuoteInputSchema = z.object({
  mood: z
    .enum(['Happy', 'Sad', 'Angry', 'Stressed', 'Calm', 'Neutral'])
    .describe('The current mood of the user.'),
});
export type GenerateMotivationalQuoteInput = z.infer<
  typeof GenerateMotivationalQuoteInputSchema
>;

const GenerateMotivationalQuoteOutputSchema = z.object({
  quote: z.string().describe('A motivational quote based on the mood.'),
});
export type GenerateMotivationalQuoteOutput = z.infer<
  typeof GenerateMotivationalQuoteOutputSchema
>;

export async function generateMotivationalQuote(
  input: GenerateMotivationalQuoteInput
): Promise<GenerateMotivationalQuoteOutput> {
  return generateMotivationalQuoteFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateMotivationalQuotePrompt',
  input: {schema: GenerateMotivationalQuoteInputSchema},
  output: {schema: GenerateMotivationalQuoteOutputSchema},
  prompt: `You are a motivational speaker. Generate a quote to inspire someone who is feeling {{{mood}}}.`,
});

const generateMotivationalQuoteFlow = ai.defineFlow(
  {
    name: 'generateMotivationalQuoteFlow',
    inputSchema: GenerateMotivationalQuoteInputSchema,
    outputSchema: GenerateMotivationalQuoteOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
