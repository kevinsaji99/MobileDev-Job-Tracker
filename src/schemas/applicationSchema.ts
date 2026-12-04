import { z } from "zod";
import { STATUSES } from "../constants/statuses";

// YYYY-MM-DD, shared by both date fields
const DATE_FORMAT = /^\d{4}-\d{2}-\d{2}$/;
// digits only, so no $, commas, dots or spaces
const WHOLE_NUMBER = /^\d+$/;

// a function so "today" is worked out on every check, not frozen at app start
function getToday() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}

export const applicationSchema = z
  .object({
    company: z
      .string()
      .trim()
      .min(1, "Enter the company name")
      .max(80, "Company name must be 80 characters or fewer"),
    jobTitle: z
      .string()
      .trim()
      .min(1, "Enter the job title")
      .max(80, "Job title must be 80 characters or fewer"),
    location: z
      .string()
      .trim()
      .min(1, 'Enter a city, or "Remote"')
      .max(80, "Location must be 80 characters or fewer"),
    dateApplied: z
      .string()
      .trim()
      .min(1, "Enter the date you applied")
      .regex(DATE_FORMAT, "Use the format YYYY-MM-DD, e.g. 2026-11-28"),
    // same STATUSES list as the screens, so they can't drift apart
    status: z.enum(STATUSES, "Choose Applied, Interview, Offer or Rejected"),
    salaryMin: z.string().trim().regex(/^\d*$/, "Numbers only, no $ or commas"),
    salaryMax: z.string().trim().regex(/^\d*$/, "Numbers only, no $ or commas"),
    interviewDate: z
      .string()
      .trim()
      .regex(DATE_FORMAT, "Use the format YYYY-MM-DD, or leave it empty")
      .or(z.literal("")),
    // no rules here since what's allowed depends on the status (rules 5 and 6)
    offerAmount: z.string().trim(),
    contactEmail: z.email("Enter a valid email, or leave it empty").or(z.literal("")),
    notes: z.string().max(500, "Notes can be 500 characters at most. Please shorten them"),
  })
  // cross-field rules refine the whole object because they need more than one field;
  // path decides which field the message shows under
  // rule 1: date applied can't be in the future
  .refine((data) => !DATE_FORMAT.test(data.dateApplied) || data.dateApplied <= getToday(), {
    message: "The date applied can't be in the future",
    path: ["dateApplied"],
  })
  // rule 2: max salary must be at least the min (only when both are filled in)
  .refine(
    (data) =>
      !WHOLE_NUMBER.test(data.salaryMin) ||
      !WHOLE_NUMBER.test(data.salaryMax) ||
      Number(data.salaryMax) >= Number(data.salaryMin),
    {
      message: "Maximum salary must be the same as or more than the minimum",
      path: ["salaryMax"],
    },
  )
  // rule 3: interview needs a date
  .refine((data) => data.status !== "Interview" || data.interviewDate !== "", {
    message: "Enter the interview date (YYYY-MM-DD)",
    path: ["interviewDate"],
  })
  // rule 4: interview can't be before the date applied
  // skipped if date applied is badly formatted, since that field already shows an error
  .refine(
    (data) =>
      data.interviewDate === "" ||
      !DATE_FORMAT.test(data.dateApplied) ||
      data.interviewDate >= data.dateApplied,
    {
      message: "The interview can't be before the date you applied",
      path: ["interviewDate"],
    },
  )
  // rule 5a: offer needs an amount
  .refine((data) => data.status !== "Offer" || data.offerAmount !== "", {
    message: "Enter the offer amount in whole dollars",
    path: ["offerAmount"],
  })
  // rule 5b: offer amount must be a whole number
  .refine(
    (data) => data.status !== "Offer" || data.offerAmount === "" || WHOLE_NUMBER.test(data.offerAmount),
    {
      message: "Offer amount must be a whole number, digits only, no $ or commas",
      path: ["offerAmount"],
    },
  )
  // rule 6: offer amount must be empty unless the status is Offer
  .refine((data) => data.status === "Offer" || data.offerAmount === "", {
    message: 'Clear the offer amount. It only applies when the status is "Offer"',
    path: ["offerAmount"],
  });

// type comes from the schema so the two can't get out of sync
export type ApplicationValues = z.infer<typeof applicationSchema>;

// a saved application is just the form values plus an id
export type Application = ApplicationValues & { id: string };

// blank form; new applications start as Applied
export const EMPTY_VALUES: ApplicationValues = {
  company: "",
  jobTitle: "",
  location: "",
  dateApplied: "",
  status: "Applied",
  salaryMin: "",
  salaryMax: "",
  interviewDate: "",
  offerAmount: "",
  contactEmail: "",
  notes: "",
};
