'use client';

// `/welcome` (WelcomeScreen.swift, ProfileSetupScreen.swift): the parent picks the learning mode,
// then makes the one profile of this browser. The name stays here: never in the address.
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { loadIndex, useContent } from '../../content/index.ts';
import { useT } from '../../i18n/react.tsx';
import { useProgressStore } from '../../services.tsx';
import {
  Art, ChoiceCard, cx, IconButton, PaperButton, PaperCard, PaperFrame, PaperIcon, PaperTag, ProgressSquares, Seal,
} from '../../ui/index.ts';
import { clearFlash, readFlash } from '../nav/flash.ts';
import { onRadioKeys, radioTab } from '../nav/radio.ts';
import { avatarArt } from '../nav/tab-shell.tsx';
import { useBrowserData } from '../nav/use-browser.ts';
import {
  ageGroupOf, AVATARS, EMPTY_DRAFT, GRADES, limitName, MODES, profileOf, suggestedVoice, type Draft, type VoiceDefaults,
} from './model.ts';
import s from './onboarding.module.css';

const TILE = { bilingual: 'EN\nVI', en_first: 'EN', vi_first: 'VI' } as const;

export function Onboarding() {
  const data = useBrowserData();
  const router = useRouter();
  const [step, setStep] = useState<'mode' | 'profile'>('mode');
  const [draft, setDraft] = useState<Draft>(EMPTY_DRAFT);
  const [flash] = useState(readFlash);
  const index = useContent('index', loadIndex);

  const hasProfile = Boolean(data?.profile);
  useEffect(() => {
    if (hasProfile) router.replace('/home/');
  }, [hasProfile, router]);
  useEffect(() => clearFlash, []);
  // The browser's Back from the second step returns to the first, with what was typed.
  useEffect(() => {
    const back = () => setStep(window.location.hash === '#profile' ? 'profile' : 'mode');
    window.addEventListener('popstate', back);
    return () => window.removeEventListener('popstate', back);
  }, []);

  const change = (part: Partial<Draft>) => setDraft((d) => ({ ...d, ...part }));
  if (!data || hasProfile) return null;

  const defaults: VoiceDefaults = Object.fromEntries(
    Object.entries(index.data?.rules ?? {}).map(([group, rules]) => [group, rules.default_voice_mode]),
  );
  return step === 'mode' ? (
    <Welcome
      draft={draft}
      change={change}
      flash={flash}
      next={() => {
        window.history.pushState(null, '', '#profile');
        setStep('profile');
      }}
    />
  ) : (
    <Profile draft={draft} change={change} defaults={defaults} back={() => window.history.back()} />
  );
}

function Welcome({
  draft, change, flash, next,
}: { draft: Draft; change: (part: Partial<Draft>) => void; flash: string | undefined; next: () => void }) {
  const t = useT();
  return (
    <PaperFrame width="wide">
      <div className={s.welcome}>
        {flash && (
          <PaperCard className={s.flash} role="status">
            <p>{t(flash)}</p>
          </PaperCard>
        )}
        <div className={s.scene}>
          <div className={s.brandRow}>
            <span className={s.mark}><Art name="ArtBrandMark" size={56} /></span>
            <div>
              <p className="sk-type-title-s">{t('welcome.brand')}</p>
              <p className={cx('sk-type-caption', s.soft)}>{t('welcome.setup_step')}</p>
            </div>
            <span className={s.steps}><ProgressSquares small count={2} current={0} label={t('welcome.step_a11y')} /></span>
          </div>
          <div className={s.hero} role="img" aria-label={t('welcome.hero_a11y')}>
            <Art name="ArtWelcomeHills" size={350} className={s.hills} />
            <Art name="ArtMascot" size={130} className={s.mascot} />
          </div>
          <p className={cx('sk-type-sentence', s.tagline)} lang="en">{t('welcome.tagline')}</p>
          <p className={cx(s.soft, s.center)} lang="vi">{t('welcome.tagline_sub')}</p>
        </div>
        <div className={s.choose}>
          <h1 className="sk-type-title">{t('welcome.question')}</h1>
          <div className={s.modes} role="radiogroup" aria-label={t('welcome.question')} onKeyDown={onRadioKeys}>
            {MODES.map((mode, i) => {
              const on = draft.languageMode === mode;
              return (
                <ChoiceCard
                  key={mode}
                  role="radio"
                  aria-checked={on}
                  tabIndex={radioTab(on, true, i)}
                  state={on ? 'selected' : 'idle'}
                  className={s.mode}
                  onClick={() => change({ languageMode: mode })}
                >
                  <span className={cx('sk-type-title-s', s.tile)} aria-hidden="true">{TILE[mode]}</span>
                  <span className={s.modeText}>
                    <span className="sk-type-body-strong">{t(`welcome.mode.${mode}`)}</span>
                    {mode === 'bilingual' && <span className={cx('sk-type-caption-s', s.badge)}>{t('welcome.mode.bilingual.badge')}</span>}
                    <span className={cx('sk-type-caption', s.soft)}>{t(`welcome.mode.${mode}.detail`)}</span>
                  </span>
                  {on && <span className={s.check}><Seal tone="correct" size="small" icon="check" /></span>}
                </ChoiceCard>
              );
            })}
          </div>
          <div className={s.next}>
            <PaperButton icon="arrowForward" onClick={next}>{t('welcome.next')}</PaperButton>
          </div>
        </div>
      </div>
    </PaperFrame>
  );
}

function Profile({
  draft, change, defaults, back,
}: { draft: Draft; change: (part: Partial<Draft>) => void; defaults: VoiceDefaults; back: () => void }) {
  const t = useT();
  const store = useProgressStore();
  const router = useRouter();
  const [failed, setFailed] = useState(false);
  const [saving, setSaving] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  useEffect(() => title.current?.focus(), []);

  const group = draft.grade === null ? 'discoverer' : ageGroupOf(draft.grade);
  const voice = draft.voice ?? suggestedVoice(draft.languageMode, draft.grade, defaults);
  const ready = profileOf(draft, defaults, 'draft', '') !== null;

  const create = async (event: FormEvent) => {
    event.preventDefault();
    const id = globalThis.crypto.randomUUID?.() ?? `local-${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
    const profile = profileOf(draft, defaults, id, new Date().toISOString());
    if (!profile || saving) return;
    setSaving(true);
    setFailed(false);
    try {
      await store.saveProfile(profile);
      router.replace('/home/');
    } catch (error) {
      console.warn('progress:', error);
      setFailed(true);
      setSaving(false);
    }
  };

  return (
    <PaperFrame width="wide" age={group} className={s.lock}>
      <form className={s.profile} onSubmit={create} autoComplete="off">
        <header className={s.header}>
          <IconButton icon="arrowBack" label={t('profile.back')} onClick={back} />
          <div>
            <h1 ref={title} tabIndex={-1} className="sk-type-title">{t('profile.title')}</h1>
            <p className={cx('sk-type-caption', s.soft)}>{t('profile.setup_step')}</p>
          </div>
          <span className={s.steps}><ProgressSquares small count={2} current={1} label={t('profile.step_a11y')} /></span>
        </header>

        <aside className={s.aside}>
          <Art name="ArtMascotHappy" size={150} className={s.asideMascot} />
          <p className={cx('sk-type-caption', s.privacy)}>
            <PaperIcon name="shield" size={24} />
            {t('web.profile.privacy')}
          </p>
        </aside>

        <div className={s.fields}>
          <div className={s.field}>
            <label className="sk-type-label" htmlFor="child-name">{t('profile.name.label')}</label>
            <input
              id="child-name"
              className={s.input}
              value={draft.name}
              placeholder={t('profile.name.prompt')}
              autoComplete="off"
              onChange={(e) => change({ name: limitName(e.target.value) })}
            />
          </div>

          <div className={s.field}>
            <p className="sk-type-label" id="avatar-label">{t('profile.avatar.label')}</p>
            <div className={s.avatars} role="radiogroup" aria-labelledby="avatar-label" onKeyDown={onRadioKeys}>
              {AVATARS.map((avatar, i) => {
                const on = draft.avatar === avatar;
                return (
                  <button
                    key={avatar}
                    type="button"
                    role="radio"
                    aria-checked={on}
                    aria-label={t(`avatar.${avatar}`)}
                    tabIndex={radioTab(on, draft.avatar !== null, i)}
                    className={s.avatar}
                    onClick={() => change({ avatar })}
                  >
                    <Art name={avatarArt(avatar)} size={56} />
                    <span className="sk-type-caption">{t(`avatar.${avatar}`)}</span>
                    {on && <span className={s.check}><Seal tone="correct" size="small" icon="check" /></span>}
                  </button>
                );
              })}
            </div>
          </div>

          <Chips
            label={t('profile.grade.label')}
            options={GRADES.map((g) => ({ value: g, label: t('profile.grade', [g]) }))}
            value={draft.grade}
            onChange={(grade) => change({ grade })}
          />

          {draft.grade !== null && (
            <PaperCard className={s.world}>
              <PaperTag fill="var(--sk-age-color)" ink="var(--sk-color-role-text-on-accent)">{t(`world.${group}`)}</PaperTag>
              <p className="sk-type-body-strong">{t(`profile.world.${group}`)}</p>
              <p className={cx('sk-type-caption', s.soft)}>{t('profile.world.caption')}</p>
            </PaperCard>
          )}

          <div className={s.field}>
            <Chips
              label={t('profile.voice.label')}
              options={(['en', 'vi', 'both'] as const).map((v) => ({ value: v, label: t(`profile.voice.${v}`) }))}
              value={voice}
              onChange={(v) => change({ voice: v })}
            />
            <p className={cx('sk-type-caption', s.soft)}>{t(draft.languageMode === 'bilingual' ? 'profile.voice.hint' : 'profile.voice.hint.joined')}</p>
          </div>

        </div>

        <div className={s.submit}>
          <div role="status">{failed && <p className={s.accent}>{t('profile.save_failed')}</p>}</div>
          <PaperButton type="submit" icon="arrowForward" disabled={!ready || saving}>{t('profile.start')}</PaperButton>
        </div>
      </form>
    </PaperFrame>
  );
}

function Chips<T extends string | number>({
  label, options, value, onChange,
}: { label: string; options: { value: T; label: string }[]; value: T | null; onChange: (value: T) => void }) {
  return (
    <div className={s.field}>
      <p className="sk-type-label" aria-hidden="true">{label}</p>
      <div className={s.chips} role="radiogroup" aria-label={label} onKeyDown={onRadioKeys}>
        {options.map((option, i) => (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={option.value === value}
            tabIndex={radioTab(option.value === value, value !== null, i)}
            className={cx('sk-type-body-strong', s.chip)}
            onClick={() => onChange(option.value)}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}
