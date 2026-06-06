import { TypeName } from '@/integrations/blizzard/types/index.ts';

export function getRarityEmoji(quality?: Pick<TypeName, 'type'>): string {
  if (!quality) return '⬜';

  switch (quality.type) {
    case 'COMMON':
      return '⬜';
    case 'UNCOMMON':
      return '🟢';
    case 'RARE':
      return '🔵';
    case 'EPIC':
      return '🟣';
    case 'LEGENDARY':
      return '🟠';
    default:
      return '⬜';
  }
}
