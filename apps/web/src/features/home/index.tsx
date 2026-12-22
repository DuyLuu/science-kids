'use client';

// Placeholder. SK-203 writes the journey.
import Link from 'next/link';
import { ContentGate } from '../../content/gate.tsx';
import { loadIndex, useContent } from '../../content/index.ts';
import { PaperCard, PaperFrame } from '../../ui/index.ts';

export function Home() {
  const index = useContent('index', loadIndex);
  return (
    <PaperFrame>
      <ContentGate content={index}>
        {(data) =>
          data.groups.map((group) => (
            <PaperCard key={group.age_group} data-age={group.age_group}>
              <h2 className="sk-type-title-s">{group.age_group}</h2>
              <ul>
                {group.topics.map((topic) => (
                  <li key={topic.key}>
                    <Link href={`/topic/?key=${topic.key}`}>{topic.title.vi}</Link>
                  </li>
                ))}
              </ul>
            </PaperCard>
          ))
        }
      </ContentGate>
    </PaperFrame>
  );
}
