/** What a server action sends back to its form when something is wrong. */
export type FormState = {
  message?: string;
  fieldErrors?: Record<string, string[] | undefined>;
};
