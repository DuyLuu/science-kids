import { PaperCard, PaperFrame } from '../../ui/index.ts';

// Placeholder. SK-207 writes the three tabs.
export function Collection({ tab }: { tab: 'cards' | 'badges' | 'words' }) {
  return (
    <PaperFrame>
      <PaperCard>
        <h1 className="sk-type-title-s">/{tab}</h1>
      </PaperCard>
    </PaperFrame>
  );
}
