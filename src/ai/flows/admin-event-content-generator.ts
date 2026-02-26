'use server';
/**
 * @fileOverview An AI-powered content assistant for club administrators to generate catchy headlines and concise descriptions for new events.
 *
 * - adminEventContentGenerator - A function that handles the content generation process for events.
 * - AdminEventContentGeneratorInput - The input type for the adminEventContentGenerator function.
 * - AdminEventContentGeneratorOutput - The return type for the adminEventContentGenerator function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AdminEventContentGeneratorInputSchema = z.object({
  eventName: z.string().describe('The name or topic of the event.'),
  eventDetails: z.string().describe('A brief overview or purpose of the event.'),
});
export type AdminEventContentGeneratorInput = z.infer<typeof AdminEventContentGeneratorInputSchema>;

const AdminEventContentGeneratorOutputSchema = z.object({
  headline: z.string().describe('A catchy and futuristic headline for the event.'),
  description: z.string().describe('A concise, engaging, and futuristic description for the event.'),
});
export type AdminEventContentGeneratorOutput = z.infer<typeof AdminEventContentGeneratorOutputSchema>;

export async function adminEventContentGenerator(input: AdminEventContentGeneratorInput): Promise<AdminEventContentGeneratorOutput> {
  return adminEventContentGeneratorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'adminEventContentGeneratorPrompt',
  input: {schema: AdminEventContentGeneratorInputSchema},
  output: {schema: AdminEventContentGeneratorOutputSchema},
  prompt: `You are an AI-powered content assistant for a futuristic university AI/ML Club. Your task is to generate highly engaging, catchy headlines and concise descriptions for new events.

The club's aesthetic is cyber-tech, premium, and futuristic, with neon glowing UI elements and holographic effects. Ensure your output matches this theme.

Event Name: {{{eventName}}}
Event Details: {{{eventDetails}}}

Generate a headline and description that will captivate students interested in AI and machine learning, aligning with the club's futuristic and innovative brand.`,
});

const adminEventContentGeneratorFlow = ai.defineFlow(
  {
    name: 'adminEventContentGeneratorFlow',
    inputSchema: AdminEventContentGeneratorInputSchema,
    outputSchema: AdminEventContentGeneratorOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    if (!output) {
      throw new Error('Failed to generate event content.');
    }
    return output;
  }
);
