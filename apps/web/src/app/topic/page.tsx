import { Suspense } from 'react';
import { Topic } from '../../features/topic/index.tsx';

// Suspense: the query is only known in the browser.
export default function Page() {
  return (
    <Suspense>
      <Topic />
    </Suspense>
  );
}
