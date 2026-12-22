'use client';

// The gate before anything a parent decides (board Web-Gate): part of the page, not a dialog.
import { useEffect, useState, type FormEvent } from 'react';
import { contentUrl, loadIndex } from '../../content/index.ts';
import { useLang, useT } from '../../i18n/react.tsx';
import { useSpeech } from '../../services.tsx';
import { cx, IconButton, PaperButton, PaperCard, PaperIcon } from '../../ui/index.ts';
import { digitsOnly, newProblem, solves } from './gate-problem.ts';
import s from './settings.module.css';

export function Gate({
  purpose, autoRead, onBack, onPass,
}: { purpose: string; autoRead: boolean; onBack: () => void; onPass: () => void }) {
  const t = useT();
  const lang = useLang();
  const speech = useSpeech();
  const [problem, setProblem] = useState(() => newProblem());
  const [answer, setAnswer] = useState('');
  const [wrong, setWrong] = useState(false);
  const hint = t('gate.child_hint');

  useEffect(() => {
    const escape = (e: KeyboardEvent) => e.key === 'Escape' && onBack();
    window.addEventListener('keydown', escape);
    return () => window.removeEventListener('keydown', escape);
  }, [onBack]);

  // The line for the child, once, in the app's voice.
  useEffect(() => {
    let live = true;
    if (autoRead) {
      loadIndex().then((index) => {
        const line = index.ui_voice['gate.child_hint']?.[lang];
        if (!live || !line || line.text !== hint) return;
        speech.addSources({ [line.sha]: { ms: line.ms, m4a: contentUrl(line.path) } });
        speech.autoplay({ id: 'gate.child_hint', clips: [{ hash: line.sha, language: lang, text: hint }] });
      }, () => {});
    }
    return () => {
      live = false;
      speech.stop();
    };
  }, [autoRead, lang, hint, speech]);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!answer) return;
    if (solves(problem, answer)) return onPass();
    setWrong(true);
    setAnswer('');
    setProblem((p) => newProblem(p));
  };

  return (
    <PaperCard className={s.gate}>
      <header className={s.header}>
        <IconButton icon="arrowBack" label={t('gate.cancel')} disc="screen" onClick={onBack} />
        <div>
          <h1 className="sk-type-title-s">{t('gate.title')}</h1>
          <p className={cx('sk-type-caption', s.soft)}>{purpose}</p>
        </div>
      </header>
      <p className={s.childHint}>
        <PaperIcon name="lock" size={32} color="var(--sk-color-role-state-current)" />
        {hint}
      </p>
      <p className={s.soft}>{t('gate.subtitle')}</p>
      <form className={s.gateForm} onSubmit={submit}>
        <p className="sk-type-title-xl" aria-hidden="true">{`${problem.left} × ${problem.right} = ?`}</p>
        <input
          key={`${problem.left}x${problem.right}`}
          className={cx('sk-type-title', s.answer)}
          aria-label={`${t('gate.problem_a11y', [problem.left, problem.right])} ${t('gate.answer.label')}`}
          inputMode="numeric"
          autoComplete="off"
          autoFocus
          placeholder="?"
          value={answer}
          onChange={(e) => setAnswer(digitsOnly(e.target.value))}
        />
        <p className={s.accent} role="alert">{wrong ? t('gate.wrong') : ''}</p>
        <PaperButton type="submit" disabled={!answer}>{t('gate.confirm')}</PaperButton>
      </form>
    </PaperCard>
  );
}
