import { DecorStyle } from '../types';
import { MatchLevel } from '../utils/styleCalculator';

export const STYLE_COLORS: Record<DecorStyle, string> = {
  [DecorStyle.Modern]: '#202c2f',
  [DecorStyle.Chinese]: '#9d3f32',
  [DecorStyle.Nordic]: '#7fa4a0',
  [DecorStyle.Japanese]: '#b58d63',
  [DecorStyle.Industrial]: '#636363',
  [DecorStyle.Mediterranean]: '#2f79a8',
  [DecorStyle.Minimalist]: '#d9d0c3'
};

export const MATCH_LEVEL_COLORS: Record<MatchLevel, string> = {
  [MatchLevel.High]: '#2d8a5e',
  [MatchLevel.Medium]: '#d49b3a',
  [MatchLevel.Low]: '#a0a0a0'
};
