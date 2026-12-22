import { Suspense } from 'react';
import { Lesson } from '../../features/lesson/index.tsx';

// Suspense: the query is only known in the browser.
export default function Page() {
  return (
    <Suspense>
      <Lesson />
    </Suspense>
  );
}
