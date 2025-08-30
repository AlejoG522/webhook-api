import { Structure } from "../base/Structure";

export class Image extends Structure {
  constructor(url: string) {
    super();
    this.setUrl(url);
  }

  static make(url: string): Image {
    return new Image(url);
  }

  build(): boolean {
    return this.urlBuild();
  }

  toArray(): Record<string, any> {
    return this.urlToArray();
  }

  toString(): string {
    return `Image(${this.urlToString()})`;
  }
}