import { Structure } from "./Structure";

export interface Name {
  getName(): string;
  setName(newName: string): Structure;
  nameToArray(): Record<string, any>;
  nameToString(): string;
}