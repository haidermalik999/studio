'use server';
/**
 * @fileOverview An AI assistant that reviews hospital staff duty rosters and highlights potential conflicts or issues.
 *
 * - aiPoweredRosterConflictDetection - A function that handles the roster conflict detection process.
 * - RosterConflictDetectionInput - The input type for the aiPoweredRosterConflictDetection function.
 * - RosterConflictDetectionOutput - The return type for the aiPoweredRosterConflictDetection function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const StaffMemberSchema = z.object({
  id: z.string().describe('Unique identifier for the staff member.'),
  employeeName: z.string().describe('The full name of the staff member.'),
  cnic: z.string().optional().describe('CNIC number of the staff member.'),
  designation: z.string().describe('The official designation or job title of the staff member.'),
  phoneNo: z.string().optional().describe('Contact phone number.'),
  joiningDate: z.string().optional().describe('Date when the staff member joined the organization.'),
  email: z.string().optional().describe('Email address of the staff member.'),
  category: z.string().describe('The broad category the staff member belongs to (e.g., "Doctors", "Nurses").'),
});

const StaffCategoryDefinitionSchema = z.object({
  name: z.string().describe('The name of the staff category (e.g., Doctors, Nurses).'),
  designations: z.array(z.string()).describe('A list of designations that belong to this category.'),
});

const ShiftTypeSchema = z.enum(['Morning', 'Evening', 'Night', 'OFF']);

const ShiftAssignmentSchema = z.object({
  employeeName: z.string().describe('The name of the staff member assigned.'),
  designation: z.string().describe('The designation of the staff member.'),
  shift: ShiftTypeSchema.describe('The assigned shift type.'),
});

const RosterEntrySchema = z.object({
  date: z.string().describe('The date of the roster entry in YYYY-MM-DD format.'),
  day: z.string().describe('The day of the week (e.g., "Monday").'),
  assignments: z.array(ShiftAssignmentSchema).describe('A list of staff assignments for this specific day.'),
});

const RosterConflictDetectionInputSchema = z.object({
  department: z.string().describe('The department for which the roster is being reviewed (e.g., "EMERGENCY", "OPD").'),
  monthYear: z.string().describe('The month and year of the roster (e.g., "July 2024").'),
  allStaff: z.array(StaffMemberSchema).describe('The complete list of all staff members with their details, including designation and category.'),
  staffCategoryDefinitions: z.array(StaffCategoryDefinitionSchema).describe('Definitions of staff categories and their associated designations, used to understand staff qualifications.'),
  rosterEntries: z.array(RosterEntrySchema).describe('The actual duty roster entries for the entire month, ordered chronologically.'),
});

export type RosterConflictDetectionInput = z.infer<typeof RosterConflictDetectionInputSchema>;

const ConflictDetailsSchema = z.record(z.string(), z.any())
  .optional()
  .describe('Additional key-value pairs providing specific details about the conflict, such as affected staff, dates, shifts, or required roles.');

const RosterConflictSchema = z.object({
  type: z.enum(['consecutive_shifts', 'insufficient_qualified_staff', 'scheduling_overlap', 'other']).describe('The type of conflict detected.'),
  description: z.string().describe('A clear, human-readable description of the identified conflict.'),
  details: ConflictDetailsSchema,
});

const RosterConflictDetectionOutputSchema = z.object({
  conflicts: z.array(RosterConflictSchema).describe('A list of all detected conflicts in the roster. If no conflicts are found, this array will be empty.'),
});

export type RosterConflictDetectionOutput = z.infer<typeof RosterConflictDetectionOutputSchema>;

// Wrapper function to call the Genkit flow.
export async function aiPoweredRosterConflictDetection(
  input: RosterConflictDetectionInput
): Promise<RosterConflictDetectionOutput> {
  return rosterConflictDetectionFlow(input);
}

const detectRosterConflictsPrompt = ai.definePrompt({
  name: 'detectRosterConflictsPrompt',
  input: { schema: RosterConflictDetectionInputSchema },
  output: { schema: RosterConflictDetectionOutputSchema },
  prompt: `You are an AI-powered assistant designed to review hospital staff duty rosters for the {{department}} department for {{monthYear}}.
Your task is to identify potential conflicts or issues based on common hospital rostering best practices and the provided staff information.

**Staff Information:**

Here is the complete list of all staff members and their designations:
{{#each allStaff}}
- {{employeeName}} (Designation: {{designation}}, Category: {{category}})
{{/each}}

Here are the definitions of staff categories and the designations they encompass. Use this to understand staff qualifications for different roles:
{{#each staffCategoryDefinitions}}
- Category "{{name}}" includes designations: {{#each designations}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
{{/each}}

**Duty Roster for Review:**

Analyze the following daily roster entries for conflicts:
{{#each rosterEntries}}
---
Date: {{date}} ({{day}})
Assignments:
{{#each assignments}}
  - Staff: {{employeeName}} (Designation: {{designation}}), Shift: {{shift}}
{{/each}}
{{/each}}
---

**Instructions for Conflict Detection:**

Please identify any of the following issues. For each detected conflict, provide a clear, concise description and include all relevant details in the 'details' field as key-value pairs (e.g., affectedStaff, date, shifts, requiredRole, etc.).

1.  **Consecutive Shifts**:
    *   A staff member is assigned a Night shift followed immediately by a Morning or Evening shift on the next calendar day.
    *   A staff member works more than 3 consecutive shifts of any type (Morning, Evening, Night) without at least one 'OFF' day in between.

2.  **Insufficient Qualified Staff**:
    *   A critical shift (e.g., any shift in EMERGENCY, or Night shifts in any department) appears to have too few staff members for key roles (e.g., Doctors, Charge Nurses), considering general hospital operational needs for patient care and supervision.
    *   A staff member is assigned to a shift where their designation (and implicitly, their category) does not seem appropriate or sufficient for the required role in that shift (e.g., a "Janitor" assigned to a "Charge Nurse" role, or too few "Doctors" in the "EMERGENCY" department). Use the provided staff category definitions to infer appropriate roles.

3.  **Scheduling Overlaps**:
    *   A single staff member is assigned to more than one distinct shift (e.g., both Morning and Evening) on the same calendar day.

If no conflicts are found, the 'conflicts' array in your JSON output should be empty.
Ensure your output is valid JSON and strictly adheres to the RosterConflictDetectionOutputSchema provided by the 'output.schema' definition.
`,
});

const rosterConflictDetectionFlow = ai.defineFlow(
  {
    name: 'rosterConflictDetectionFlow',
    inputSchema: RosterConflictDetectionInputSchema,
    outputSchema: RosterConflictDetectionOutputSchema,
  },
  async (input) => {
    const { output } = await detectRosterConflictsPrompt(input);
    return output!;
  }
);