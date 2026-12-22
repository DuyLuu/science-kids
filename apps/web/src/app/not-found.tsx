'use client';

import { NotFound } from '../content/gate.tsx';
import { PaperFrame } from '../ui/index.ts';

export default function Page() {
  return (
    <PaperFrame>
      <NotFound />
    </PaperFrame>
  );
}
