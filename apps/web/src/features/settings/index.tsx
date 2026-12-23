'use client';

// `/settings` (SettingsScreen.swift, board Web-Settings): language (the voice follows it), reading
// aloud, where progress is kept, image credits, and deleting everything: gate, step one, step two.
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { loadIndex, useContent } from '../../content/index.ts';
import { useT } from '../../i18n/react.tsx';
import type { ChildProfile } from '../../progress/types.ts';
import { useProgressStore, useSpeech } from '../../services.tsx';
import { cx, IconButton, PaperButton, PaperCard, PaperFrame, PaperIcon } from '../../ui/index.ts';
import { clearFlash, setFlash } from '../nav/flash.ts';
import { onRadioKeys, radioTab } from '../nav/radio.ts';
import { useChild, type BrowserData } from '../nav/use-browser.ts';
import { matchingVoice } from '../onboarding/model.ts';
import { Gate } from './gate.tsx';
import { languageDetail } from './language-detail.ts';
import s from './settings.module.css';

const LANGUAGES = [
  { mode: 'en_first', key: 'en' },
  { mode: 'vi_first', key: 'vi' },
  { mode: 'bilingual', key: 'both' },
] as const;

type Flow = 'settings' | 'gate' | 'step1' | 'step2' | 'deleting';

export function Settings() {
  const child = useChild();
  if (!child) return <PaperFrame>{null}</PaperFrame>;
  return <Screen child={child} />;
}

function Screen({ child }: { child: BrowserData & { profile: ChildProfile } }) {
  const t = useT();
  const router = useRouter();
  const store = useProgressStore();
  const speech = useSpeech();
  const index = useContent('index', loadIndex);
  const { profile, settings } = child;
  const [flow, setFlow] = useState<Flow>('settings');
  const [saveFailed, setSaveFailed] = useState(false);
  const [deleteFailed, setDeleteFailed] = useState(false);
  const deleteButton = useRef<HTMLButtonElement>(null);
  const returning = useRef(false);

  // Cancelled: the keyboard goes back to the button that started it.
  useEffect(() => {
    if (flow === 'settings' && returning.current) {
      returning.current = false;
      deleteButton.current?.focus();
    }
  }, [flow]);
  const cancel = useCallback(() => {
    returning.current = true;
    setFlow('settings');
  }, []);

  const save = (work: Promise<void>) => {
    setSaveFailed(false);
    work.catch((error) => {
      console.warn('progress:', error);
      setSaveFailed(true);
    });
  };

  const remove = async () => {
    setFlow('deleting');
    speech.stop();
    // Set before: the empty store sends this screen to /welcome as soon as it is cleared.
    setFlash('guest.delete.done');
    try {
      await store.clearAll();
      router.replace('/welcome/');
    } catch (error) {
      console.warn('progress:', error);
      clearFlash();
      setDeleteFailed(true);
      cancel();
    }
  };

  if (flow === 'gate') {
    return (
      <PaperFrame>
        <Gate purpose={t('gate.purpose.delete_guest')} autoRead={settings.auto_read} onBack={cancel} onPass={() => setFlow('step1')} />
      </PaperFrame>
    );
  }

  return (
    <PaperFrame width="wide">
      <header className={s.header}>
        <IconButton icon="arrowBack" label={t('settings.back')} onClick={() => router.push('/home/')} />
        <h1 className="sk-type-title">{t('settings.title')}</h1>
      </header>
      {!child.persistent && (
        <PaperCard role="status">
          <p className="sk-type-caption">{t('web.storage.blocked')}</p>
        </PaperCard>
      )}
      <div className={s.sheets}>
        <PaperCard className={s.sheet}>
          <section className={s.group}>
            <h2 className="sk-type-label" id="language-title">{t('settings.language.title')}</h2>
            <div role="radiogroup" aria-labelledby="language-title" className={s.radios} onKeyDown={onRadioKeys}>
              {LANGUAGES.map(({ mode, key }, i) => {
                const on = profile.language_mode === mode;
                return (
                  <button
                    key={mode}
                    type="button"
                    role="radio"
                    aria-checked={on}
                    tabIndex={radioTab(on, true, i)}
                    className={s.radio}
                    onClick={() => {
                      speech.stop();
                      save(store.saveProfile({ ...profile, language_mode: mode, voice_mode: matchingVoice(mode) }));
                    }}
                  >
                    <span className={s.dot} aria-hidden="true" />
                    <span>
                      <span className="sk-type-body-strong">{t(`settings.language.${key}`)}</span>
                      <span className={cx('sk-type-caption', s.soft)}>{t(languageDetail(mode, on, profile.voice_mode))}</span>
                    </span>
                  </button>
                );
              })}
            </div>
            <p className={cx('sk-type-caption', s.soft)}>{t('settings.language.caption', [profile.name])}</p>
          </section>
          <section className={s.group}>
            <button
              type="button"
              role="switch"
              aria-checked={settings.auto_read}
              aria-labelledby="autoread-title"
              aria-describedby="autoread-detail"
              className={s.switchRow}
              onClick={() => {
                speech.stop();
                save(store.saveSettings({ auto_read: !settings.auto_read }));
              }}
            >
              <span>
                <span className="sk-type-body-strong" id="autoread-title">{t('web.settings.autoread.title')}</span>
                <span className={cx('sk-type-caption', s.soft)} id="autoread-detail">
                  {t(`web.settings.autoread.${settings.auto_read ? 'on' : 'off'}`)}
                </span>
              </span>
              <span className={s.switchSide} aria-hidden="true">
                <span className={s.track}><span className={s.knob} /></span>
                <span className="sk-type-caption-s">{t(`web.settings.switch.${settings.auto_read ? 'on' : 'off'}`)}</span>
              </span>
            </button>
            <p className={cx('sk-type-caption', s.soft)}>{t('web.settings.autoread.reader')}</p>
          </section>
          <div role="status">{saveFailed && <p className={s.accent}>{t('settings.save_failed')}</p>}</div>
        </PaperCard>

        <PaperCard className={s.sheet}>
          <section className={s.group}>
            <h2 className="sk-type-label">{t('web.storage.title')}</h2>
            <p>{t('web.storage.where')}</p>
            <p>{t('web.storage.lost')}</p>
            <p>{t('web.storage.other')}</p>
            <p>{t('web.storage.expire')}</p>
            <p className={cx('sk-type-caption', s.soft)}>{t('web.storage.return')}</p>
          </section>
          <Link href="/credits/" className={s.creditsRow}>
            <PaperIcon name="book" size={20} />
            <span className="sk-type-body-strong">{t('credits.entry')}</span>
            <PaperIcon name="arrowForward" size={20} />
          </Link>
          <div className={s.group}>
            <PaperButton
              ref={deleteButton}
              variant="secondary"
              className={s.danger}
              disabled={flow === 'deleting'}
              onClick={() => {
                setDeleteFailed(false);
                setFlow('gate');
              }}
            >
              {t('web.delete.button')}
            </PaperButton>
            <div role="status">
              {flow === 'deleting' && <p className="sk-type-caption">{t('guest.delete.deleting')}</p>}
              {deleteFailed && <p className={s.accent}>{t('web.delete.failed')}</p>}
            </div>
            {index.data && (
              <p className={cx('sk-type-caption-s', s.soft)}>{t('web.settings.content_version', [index.data.content_version])}</p>
            )}
          </div>
        </PaperCard>
      </div>

      {flow === 'step1' && (
        <Confirm
          key="step1"
          title={t('guest.delete.title')}
          body={t('web.delete.step1.body', [profile.name])}
          keep={t('profile.delete.step1.cancel')}
          go={t('profile.delete.step1.continue')}
          onKeep={cancel}
          onGo={() => setFlow('step2')}
        />
      )}
      {flow === 'step2' && (
        <Confirm
          key="step2"
          title={t('profile.delete.step2.title')}
          body={t('profile.delete.step2.body', [profile.name])}
          keep={t('profile.delete.step2.cancel')}
          go={t('profile.delete.step2.confirm')}
          onKeep={cancel}
          onGo={() => void remove()}
        />
      )}
    </PaperFrame>
  );
}

/** One of the two questions before deleting: keeping is first, primary and focused; Esc keeps. */
function Confirm({
  title, body, keep, go, onKeep, onGo,
}: { title: ReactNode; body: ReactNode; keep: string; go: string; onKeep: () => void; onGo: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const first = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    dialog.current!.showModal();
    first.current!.focus();
  }, []);
  return (
    <dialog
      ref={dialog}
      className={s.dialog}
      aria-labelledby="confirm-title"
      aria-describedby="confirm-body"
      onCancel={(e) => {
        e.preventDefault();
        onKeep();
      }}
    >
      <h2 className="sk-type-title" id="confirm-title">{title}</h2>
      <p id="confirm-body">{body}</p>
      <PaperButton ref={first} onClick={onKeep}>{keep}</PaperButton>
      <PaperButton variant="secondary" onClick={onGo}>{go}</PaperButton>
    </dialog>
  );
}
