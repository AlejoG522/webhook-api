import { Loader } from "../../../../Loader";

export abstract class Structure {
  protected name: string = "";
  protected url: string = "";
  protected icon: string = "";

  // Abstract methods
  abstract build(): boolean;
  abstract toArray(): Record<string, any>;
  abstract toString(): string;

  // ---------- Methods Name ----------
  setName(newName: string): this {
    this.name = newName;
    return this;
  }

  getName(): string {
    return this.name;
  }

  nameToArray(): Record<string, any> {
    return { name: this.getName() };
  }

  nameToString(): string {
    return `name=${this.getName()}`;
  }

  // ---------- URL Methods ----------
  setUrl(newUrl: string): this {
    this.url = newUrl;
    return this;
  }

  getUrl(): string {
    return this.url;
  }

  urlBuild(): boolean {
    return this.url.length > 0 && Loader.getInstance().isValidUrl(this.url);
  }

  urlToArray(): Record<string, any> {
    return { url: this.getUrl() };
  }

  urlToString(): string {
    return `url=${this.getUrl()}`;
  }

  // ---------- Icon Methods ----------
  setIcon(newIcon: string): this {
    this.icon = newIcon;
    return this;
  }

  getIcon(): string {
    return this.icon;
  }

  iconBuild(): boolean {
    return this.icon.length > 0 && Loader.getInstance().isValidUrl(this.icon);
  }

  iconToArray(): Record<string, any> {
    return { icon_url: this.getIcon() };
  }

  iconToString(): string {
    return `icon=${this.getIcon()}`;
  }
}
