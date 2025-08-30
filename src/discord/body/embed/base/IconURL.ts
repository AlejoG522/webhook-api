export interface IconURL {
  setIcon(icon: string): this;
  getIcon(): string;
  iconBuild(): boolean;
  iconToArray(): Record<string, any>;
  iconToString(): string;
}