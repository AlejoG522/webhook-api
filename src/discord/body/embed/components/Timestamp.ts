import { Structure } from "../base/Structure";

export class Timestamp extends Structure {
  private date: Intl.DateTimeFormat;
  private format: Date;

  constructor(date: Intl.DateTimeFormat, format?: Date) {
    super();
    this.date = date;
    this.format = format ?? new Date(); // If not passed, the current UTC date is used
  }

  static make(date: Intl.DateTimeFormat, format?: Date): Timestamp {
    return new Timestamp(date, format);
  }

  setFormat(format: Date): Timestamp {
    this.format = format;
    return this;
  }

  getFormat(): Date {
    return this.format;
  }

  getFormatted(): string {
  return this.date.format(this.format);
}

  getDate(): Intl.DateTimeFormat {
    return this.date;
  }

  build(): boolean {
    return this.date != null;
  }

  toArray(): Record<string, any> {
    return {};
  }

  toString(): string {
    // Format the date using Intl.DateTimeFormat
    return `Timestamp(data=${this.date.format(this.format)},timezone=${this.format.toISOString()})`;
  }
}
