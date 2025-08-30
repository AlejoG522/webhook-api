import { Structure } from "../base/Structure";

export class Thumbnail extends Structure {
  constructor(url: string) {
    super();
    this.setUrl(url);
  }

  static make(url: string): Thumbnail {
    return new Thumbnail(url);
  }

  build(): boolean {
    return this.urlBuild();
  }

  toArray(): Record<string, any> {
    return this.urlToArray();
  }

  toString(): string {
    return `Thumbnail(${this.urlToString()})`;
  }
}