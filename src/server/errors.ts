/** An error whose message is safe to show to the user. */
export class UserFacingError extends Error {}

export class ForbiddenError extends UserFacingError {
  constructor() {
    super("You do not have permission to do that.");
  }
}

/** Also used when a project exists but the user may not see it. */
export class NotFoundError extends UserFacingError {
  constructor(what: string) {
    super(`${what} was not found.`);
  }
}
