import type { COLOR_PALETTE } from '../consts/colorPalette';

export type BgAccentColors = keyof typeof COLOR_PALETTE;
export type BgAccentColorValues = (typeof COLOR_PALETTE)[BgAccentColors];
