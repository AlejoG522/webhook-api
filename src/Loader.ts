export class Loader {
  private static instance: Loader;

  private constructor() {}

  public static getInstance(): Loader {
    if (!Loader.instance) {
      Loader.instance = new Loader();
    }
    return Loader.instance;
  }

  public isValidUrl(url: string): boolean {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  }

  private quote(str: string): string {
    return `"${str}"`;
  }

 public formatToJson(entries: [string, any][]): string {
  let builder = "{";
  entries.forEach(([key, value], i) => {
    builder += `"${key}":`;
    if (typeof value === "string") {
      builder += `"${value}"`;
    } else if (typeof value === "number" || typeof value === "boolean") {
      builder += value;
    } else if (Array.isArray(value)) {
      builder += `[${value.join(",")}]`;
    } else if (value && typeof value === "object") {
      builder += this.formatToJson(Object.entries(value)); // recursive for objects
    } else {
      throw new Error(`Invalid value for key ${key}`);
    }
    builder += i === entries.length - 1 ? "}" : ",";
  });
  return builder;
}
}