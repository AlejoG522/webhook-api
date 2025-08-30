import { Structure } from "./Structure";

export interface URL {
  setUrl(url: string): Structure;
  getUrl(): string;
  urlBuild(): boolean;
  urlToArray(): Record<string, any>;
  urlToString(): string;
}