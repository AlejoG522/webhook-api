import { Structure } from "../../embed/base/Structure";

export class Field extends Structure {
  private value: string;
  private inline: boolean;

  constructor(name: string, value: string, inline: boolean = false) {
    super();
    this.setName(name);
    this.value = value;
    this.inline = inline;
  }

  static make(name: string, value: string, inline?: boolean): Field {
    return new Field(name, value, inline ?? false);
  }

  static makeWithoutInline(name: string, value: string): Field {
    return new Field(name, value, false);
  }

  // ---------- Field Methods ----------
  setValue(value: string): this {
    this.value = value;
    return this;
  }

  getValue(): string {
    return this.value;
  }

  setInline(inline: boolean): this {
    this.inline = inline;
    return this;
  }

  getInline(): boolean {
    return this.inline;
  }

  // ---------- Implementation Structure ----------
  build(): boolean {
    return !!this.getValue() && this.getValue().length > 0 && !!this.getName() && this.getName().length > 0;
  }

  toArray(): Record<string, any> {
    const result: Record<string, any> = this.nameToArray();
    result["value"] = this.getValue();
    result["inline"] = this.getInline();
    return result;
  }

  toString(): string {
    return `Field(${this.nameToString()},value=${this.getValue()},inline=${this.getInline()})`;
  }

  // ---------- Methods Name ----------
  getName(): string {
    return this.name;
  }

  setName(name: string): this {
    this.name = name;
    return this;
  }

  nameToArray(): Record<string, any> {
    return { name: this.name };
  }

  nameToString(): string {
    return `name=${this.name}`;
  }
}