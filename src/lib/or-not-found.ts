import { notFound } from "next/navigation";
import { NotFoundError } from "@/server/errors";

/** Shows the 404 page when a page asks for something the user cannot see. */
export async function orNotFound<T>(promise: Promise<T>): Promise<T> {
  try {
    return await promise;
  } catch (error) {
    if (error instanceof NotFoundError) notFound();
    throw error;
  }
}
