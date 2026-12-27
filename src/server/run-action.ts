import { z } from "zod";
import type { FormState } from "@/lib/form-state";
import { UserFacingError } from "@/server/errors";

/**
 * Turns expected errors into messages for the form.
 * Unexpected errors are rethrown so Next.js logs them and shows the error page.
 */
export async function runAction(work: () => Promise<void>): Promise<FormState> {
  try {
    await work();
    return {};
  } catch (error) {
    if (error instanceof z.ZodError) {
      return { message: "Check the highlighted fields.", fieldErrors: z.flattenError(error).fieldErrors };
    }
    if (error instanceof UserFacingError) return { message: error.message };
    throw error;
  }
}
