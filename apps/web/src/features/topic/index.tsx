'use client';

// Placeholder. SK-203 writes the topic screen.
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { ContentGate } from '../../content/gate.tsx';
import { loadTopic, useContent } from '../../content/index.ts';
import { useSpeech } from '../../services.tsx';
import { PaperCard, PaperFrame } from '../../ui/index.ts';

export function Topic() {
  const speech = useSpeech();
  const key = useSearchParams().get('key') ?? '';
  const topic = useContent(`topic/${key}`, () => loadTopic(key));
  return (
    <PaperFrame age={topic.data?.topic.age_group}>
      <ContentGate content={topic}>
        {(data) => (
          <PaperCard>
            <h1 className="sk-type-title-s">{data.topic.title.vi}</h1>
            <ul>
              {data.lessons.map((lesson) => (
                <li key={lesson.id}>
                  <Link href={`/lesson/?id=${lesson.id}`} onClick={() => speech.unlock()}>
                    {lesson.number}. {lesson.title.vi}
                  </Link>
                </li>
              ))}
            </ul>
          </PaperCard>
        )}
      </ContentGate>
    </PaperFrame>
  );
}
