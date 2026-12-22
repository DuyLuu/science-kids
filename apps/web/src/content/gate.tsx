'use client';

// The loading, error and not-found states of a page that reads content (web-layout-spec 9).
import { useRouter } from 'next/navigation';
import { useEffect, useState, type ReactNode } from 'react';
import { useLang, useT } from '../i18n/react.tsx';
import { useSpeech } from '../services.tsx';
import { Art, ListenButton, PaperButton, PaperCard } from '../ui/index.ts';
import s from './gate.module.css';
import { contentUrl, loadIndex } from './client.ts';
import type { VoiceLine } from './types.ts';
import type { Content } from './use-content.ts';

const delay = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--sk-layout-web-loading-delay')) || 300;

/** `lesson` changes the words; nothing shows during the first 300 ms. */
export function Loading({ lesson }: { lesson?: boolean }) {
  const t = useT();
  const [show, setShow] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setShow(true), delay());
    return () => clearTimeout(timer);
  }, []);
  if (!show) return null;
  return (
    <div className={s.state} role="status">
      <Art name="ArtMascotThink" size={120} className={s.sway} />
      <p className="sk-type-title-s">{t(lesson ? 'web.loading.lesson' : 'web.loading.page')}</p>
      <div className={s.blocks} aria-hidden="true">
        <span /> <span /> <span />
      </div>
    </div>
  );
}

/** The line for the child, with its clip from the app's voice when the server can be reached. */
function ChildHint() {
  const t = useT();
  const lang = useLang();
  const speech = useSpeech();
  const [line, setLine] = useState<VoiceLine>();
  const words = t('gate.child_hint');
  useEffect(() => {
    let current = true;
    loadIndex().then(
      (index) => current && setLine(index.ui_voice['gate.child_hint']?.[lang]),
      () => {},
    );
    return () => {
      current = false;
    };
  }, [lang]);
  // Only a clip that says the printed words.
  const clip = line?.text === words ? line : undefined;
  const say = () => {
    if (!clip) return;
    speech.unlock();
    speech.addSources({ [clip.sha]: { ms: clip.ms, m4a: contentUrl(clip.path) } });
    speech.play({ id: 'gate.child_hint', clips: [{ hash: clip.sha, language: lang, text: words }] });
  };
  return (
    <div className={s.hint}>
      <p className="sk-type-caption">{words}</p>
      {clip && <ListenButton label={t('lesson.listen')} disc="screen" onClick={say} />}
    </div>
  );
}

export function Problem({
  title, body, onRetry, backHref = '/home/',
}: { title: string; body: string; onRetry?: () => void; backHref?: string }) {
  const t = useT();
  const router = useRouter();
  return (
    <PaperCard className={s.problem} role="alert">
      <Art name="ArtMascotThink" size={120} />
      <h1 className="sk-type-title">{title}</h1>
      <p>{body}</p>
      <ChildHint />
      {onRetry && (
        <PaperButton icon="retry" leadingIcon onClick={onRetry}>
          {t('content.error.retry')}
        </PaperButton>
      )}
      <PaperButton variant="secondary" icon="arrowBack" leadingIcon onClick={() => router.push(backHref)}>
        {t('lesson.back')}
      </PaperButton>
    </PaperCard>
  );
}

export function NotFound({ kind = 'page', backHref }: { kind?: 'page' | 'lesson'; backHref?: string }) {
  const t = useT();
  return <Problem title={t(`web.notfound.${kind}.title`)} body={t('web.notfound.body')} backHref={backHref} />;
}

/** `<ContentGate content={useContent(…)}>{(data) => …}</ContentGate>` */
export function ContentGate<T>({
  content, kind = 'page', children,
}: { content: Content<T>; kind?: 'page' | 'lesson'; children: (data: T) => ReactNode }) {
  const t = useT();
  if (content.status === 'loading') return <Loading lesson={kind === 'lesson'} />;
  if (content.status === 'ready') return <>{children(content.data)}</>;
  if (content.error.kind === 'not_found') return <NotFound kind={kind} />;
  return content.error.kind === 'network' ? (
    <Problem title={t('topic.alert.offline.title')} body={t('topic.alert.offline.body')} onRetry={content.retry} />
  ) : (
    <Problem title={t('content.error.title')} body={t('web.error.body')} onRetry={content.retry} />
  );
}
