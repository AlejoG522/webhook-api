import { Structure } from "../base/Structure";

export class Footer extends Structure {
  private text: string;

  constructor(text: string) {
    super();
    this.text = text;
    // Properties inherited from Structure:
    // this.name
    // this.url
    // this.icon
  }

  static make(text: string): Footer {
    return new Footer(text);
  }

  setText(text: string): this {
    this.text = text;
    return this;
  }

  getText(): string {
    return this.text;
  }

  // ---------- Build method ----------
  build(): boolean {
    // Check text
    if (!this.text || this.text.length === 0) return false;
    // Check icon from Structure
    if (this.getIcon() && this.getIcon().length > 0 && !this.iconBuild()) return false;
    return true;
  }

  // ---------- toArray ----------
  toArray(): Record<string, any> {
    const result: Record<string, any> = {};
    result.text = this.getText();

    // Include icon if exists
    if (this.getIcon() && this.getIcon().length > 0) {
      Object.assign(result, this.iconToArray());
    }

    // In the future, name and URL could be added too
    if (this.getName() && this.getName().length > 0) {
      Object.assign(result, this.nameToArray());
    }

    if (this.getUrl() && this.getUrl().length > 0) {
      Object.assign(result, this.urlToArray());
    }

    return result;
  }

  // ---------- toString ----------
  toString(): string {
    return `Footer(text=${this.getText()}, ${this.iconToString()}, ${this.nameToString()}, ${this.urlToString()})`;
  }
}