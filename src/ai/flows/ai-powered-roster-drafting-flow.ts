'use server';
/**
 * @fileOverview An AI-powered tool for drafting monthly duty rosters.
 *
 * - generateRosterDraft - A function that generates an initial draft of a monthly duty roster.
 * - AiPoweredRosterDraftingInput - The input type for the generateRosterDraft function.
 * - AiPoweredRosterDraftingOutput - The return type for the generateRosterDraft function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Input Schema Definition
const StaffAvailabilitySchema = z.object({
  id: z.string().describe('Unique identifier for the staff member.'),
  name: z.string().describe('Full name of the staff member.'),
  designation: z.string().describe('Designation of the staff member (e.g., "Consultants", "Charge Nurse").'),
  availableDays: z.array(z.number().min(1).max(31)).describe('Array of days of the month (1-31) the staff member is available.'),
  preferredShifts: z.array(z.enum(['Morning', 'Evening', 'Night'])).optional().describe('Optional array of preferred shifts for the staff member.'),
});

const ShiftRequirementsSchema = z.record(
  z.enum(['Morning', 'Evening', 'Night']),
  z.record(z.string(), z.number().min(0)).describe('Map of staff designations to required count for this shift (e.g., {"Doctor": 2, "Charge Nurse": 3}).')
).describe('Defines the required staff count per designation for each shift type.');

const AiPoweredRosterDraftingInputSchema = z.object({
  department: z.string().describe('The department for which the roster is being drafted (e.g., "EMERGENCY", "OPD").'),
  month: z.number().min(1).max(12).describe('The month number (1-12) for the roster.'),
  year: z.number().describe('The year for the roster.'),
  staffAvailability: z.array(StaffAvailabilitySchema).describe('List of staff members with their availability and roles.'),
  shiftRequirements: ShiftRequirementsSchema.describe('Required staffing levels per shift for the department.'),
});
export type AiPoweredRosterDraftingInput = z.infer<typeof AiPoweredRosterDraftingInputSchema>;

// Output Schema Definition
const DailyAssignmentSchema = z.object({
  staffId: z.string().describe('Unique identifier for the assigned staff member.'),
  staffName: z.string().describe('Name of the assigned staff member.'),
  designation: z.string().describe('Designation of the assigned staff member.'),
  shift: z.enum(['Morning', 'Evening', 'Night', 'OFF']).describe('The assigned shift for the staff member on this day, or "OFF" if not working.'),
});

const DailyRosterEntrySchema = z.object({
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).describe('The full date for the roster entry in YYYY-MM-DD format.'),
  day: z.string().describe('The day of the week for the roster entry (e.g., "Monday", "Tuesday").'),
  assignments: z.array(DailyAssignmentSchema).describe('List of staff assignments for this specific day.'),
});

const AiPoweredRosterDraftingOutputSchema = z.object({
  monthlyRoster: z.array(DailyRosterEntrySchema).describe('An array representing the daily assignments for the entire month.'),
  notes: z.string().optional().describe('Any additional notes or considerations from the AI regarding the drafted roster, e.g., understaffing warnings.'),
});
export type AiPoweredRosterDraftingOutput = z.infer<typeof AiPoweredRosterDraftingOutputSchema>;

export async function generateRosterDraft(input: AiPoweredRosterDraftingInput): Promise<AiPoweredRosterDraftingOutput> {
  return aiPoweredRosterDraftingFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiPoweredRosterDraftingPrompt',
  input: {schema: AiPoweredRosterDraftingInputSchema},
  output: {schema: AiPoweredRosterDraftingOutputSchema},
  prompt: `You are an expert hospital roster manager. Your task is to create an initial draft of a monthly duty roster for THQ Hospital Sillanwali.\n\nYou must analyze the provided staff availability, designations, and departmental shift requirements to generate a balanced and efficient schedule.\n\nGuidelines:\n1.  **Strictly adhere to staff availability**: Only assign staff to shifts on their 'availableDays'. If a staff member is not available on a specific day, they must be marked as "OFF" for that day.\n2.  **Meet shift requirements**: Try to meet the 'shiftRequirements' for each designation and shift type as closely as possible.\n3.  **Fair distribution**: Distribute shifts as fairly as possible among available staff, considering preferred shifts if provided, but prioritizing meeting requirements.\n4.  **Cover all days**: Generate assignments for every day of the specified month, from the 1st to the last day.\n5.  **Output Format**: The output must be a JSON object strictly following the 'AiPoweredRosterDraftingOutputSchema'. Ensure all fields are present and correctly formatted.\n6.  **Staff on OFF**: If a staff member is not assigned to any shift on a particular day, explicitly assign them "OFF" for that day in the 'shift' field.\n7.  **Generate accurate dates and days of the week**: For each daily entry, calculate the correct 'date' (YYYY-MM-DD) and 'day' of the week based on the provided month and year.\n\nHere is the input data:\n\nDepartment: {{{department}}}\nMonth: {{{month}}}\nYear: {{{year}}}\n\nStaff Availability:\n{{#each staffAvailability}}\n- ID: {{this.id}}, Name: {{this.name}}, Designation: {{this.designation}}, Available Days: {{JSON.stringify this.availableDays}}, Preferred Shifts: {{JSON.stringify this.preferredShifts}}\n{{/each}}\n\nShift Requirements (Designation: Count per shift):\n{{#each shiftRequirements}}\n  {{@key}}:\n  {{#each this}}\n    - {{@key}}: {{this}}\n  {{/each}}\n{{/each}}\n\nGenerate the monthly roster draft in JSON format:`,
});

const aiPoweredRosterDraftingFlow = ai.defineFlow(
  {
    name: 'aiPoweredRosterDraftingFlow',
    inputSchema: AiPoweredRosterDraftingInputSchema,
    outputSchema: AiPoweredRosterDraftingOutputSchema,
  },
  async input => {
    // Genkit handles the direct call to the prompt with the input.
    // The prompt will use the LLM to generate the structured output.
    const {output} = await prompt(input);
    if (!output) {
      throw new Error('Failed to generate roster draft.');
    }
    return output;
  }
);
