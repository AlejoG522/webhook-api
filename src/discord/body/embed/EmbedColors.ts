export const EmbedColors = {
  Default: 0,
  Aqua: 0x1ABC9C,
  DarkAqua: 0x11806A,
  Green: 0x57F287,
  DarkGreen: 0x1F8B4C,
  Blue: 0x3498DB,
  DarkBlue: 0x206694,
  Purple: 0x9B59B6,
  DarkPurple: 0x71368A,
  LuminousVividPink: 0xE91E63,
  DarkVividPink: 0xAD1457,
  Gold: 0xF1C40F,
  DarkGold: 0xC27C0E,
  Orange: 0xE67E22,
  DarkOrange: 0xA84300,
  Red: 0xED4245,
  DarkRed: 0x992D22,
  Grey: 0x95A5A6,
  DarkGrey: 0x979C9F,
  DarkerGrey: 0x7F8C8D,
  LightGrey: 0xBCC0C0,
  Navy: 0x34495E,
  DarkNavy: 0x2C3E50,
  Yellow: 0xFFFF00
} as const;

export type EmbedColor = typeof EmbedColors[keyof typeof EmbedColors];