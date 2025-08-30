import { Structure } from "../../embed/base/Structure";
import { Name } from "../../embed/base/Name";
import { URL } from "../../embed/base/URL";
import { IconURL } from "../../embed/base/IconURL";

export class Author extends Structure implements Name, URL, IconURL {
  public name: string = "";
  public url: string = "";
  public icon: string = "";

  constructor(name: string) {
    super();
    this.setName(name);
  }

  static make(name: string): Author {
    return new Author(name);
  }

  // ---------- Build Implementation ----------
  build(): boolean {
    if (!this.name || this.name.length === 0) return false;

    if (this.url && this.url.length > 0 && !this.urlBuild()) return false;
    if (this.icon && this.icon.length > 0 && !this.iconBuild()) return false;

    return true;
  }

  // ---------- toArray Implementation ----------
  toArray(): Record<string, any> {
    const result: Record<string, any> = { ...this.nameToArray() };

    if (this.url && this.url.length > 0) Object.assign(result, this.urlToArray());
    if (this.icon && this.icon.length > 0) Object.assign(result, this.iconToArray());

    return result;
  }

  // ---------- toString Implementation ----------
  toString(): string {
    return `Author(${this.nameToString()},${this.urlToString()},${this.iconToString()})`;
  }
}