export interface Theme {
  name: string;
  accent: string;
  cyan: string;
  bg: string;
  xpRequired: number;
}

export const themes: Record<string, Theme> = {
  default: { name: 'Neon Green', accent: '#00ff9c', cyan: '#39d6ff', bg: '#0a0e14', xpRequired: 0 },
  matrix: { name: 'Matrix Green', accent: '#00ff41', cyan: '#00ff41', bg: '#000000', xpRequired: 500 },
  blood: { name: 'Blood Red', accent: '#ff3333', cyan: '#ff6666', bg: '#1a0000', xpRequired: 1000 },
  cyberpunk: { name: 'Cyberpunk Purple', accent: '#bc13fe', cyan: '#ff00ff', bg: '#0a0014', xpRequired: 2000 },
  amber: { name: 'Amber CRT', accent: '#ffb000', cyan: '#ffcc00', bg: '#1a0e00', xpRequired: 3000 },
};

export const themesArray: Theme[] = Object.values(themes);
