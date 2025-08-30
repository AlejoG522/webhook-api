export class BodyException extends Error {
  public cause?: Error | null;

  constructor();
  constructor(message: string);
  constructor(cause: Error);
  constructor(cause: Error, message: string);
  constructor(arg1?: string | Error, arg2?: string) {
    if (typeof arg1 === "string") {
      super(arg1);
      this.cause = null;
    } else if (arg1 instanceof Error && arg2) {
      super(arg2);
      this.cause = arg1;
    } else if (arg1 instanceof Error) {
      super(arg1.message);
      this.cause = arg1;
    } else {
      super();
      this.cause = null;
    }
    this.name = "BodyException";
  }
}