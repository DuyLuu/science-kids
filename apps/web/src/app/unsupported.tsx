// The two pages that need no code of ours (web-strings 7): a browser too old to run the app, and
// JavaScript turned off. Plain HTML in both languages, with the browser's own colours as the
// fallback of what such a browser may not know.
import { translate, type Lang } from '../i18n/index.ts';

const LANGS: Lang[] = ['vi', 'en'];

/**
 * What the built app cannot do without. Features, never the browser's name: the syntax and
 * library of Next 16's targets, and the regex lookbehind of `i18n/spoken.ts`. ES5 only.
 */
export const BROWSER_CHECK = `(function () {
  try {
    if (!window.fetch || !window.Promise || !Promise.allSettled) throw 0;
    if (!window.structuredClone || !Object.hasOwn || !Array.prototype.at) throw 0;
    if (!window.Intl || !Intl.PluralRules) throw 0;
    if (!window.CSS || !CSS.supports('translate', '0px')) throw 0;
    new RegExp('(?<=\\\\p{L})-', 'u');
  } catch (e) {
    document.documentElement.className += ' sk-old';
  }
})();`;

const page = { maxWidth: 560, margin: '0 auto', padding: 24, textAlign: 'center' } as const;

export function BrowserCheck() {
  return (
    <>
      <style>{'#sk-old{display:none}html.sk-old #sk-old{display:block}html.sk-old #sk-app{display:none}'}</style>
      <script dangerouslySetInnerHTML={{ __html: BROWSER_CHECK }} />
      <div id="sk-old">
        <div style={page}>
          {LANGS.map((lang) => (
            <section key={lang} lang={lang}>
              <h1>{translate('web.browser.old.title', lang)}</h1>
              <p>{translate('web.browser.old.body', lang)}</p>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}

export function NoScript() {
  return (
    <noscript>
      <style>{'#sk-app{display:none}'}</style>
      <div style={page}>
        {LANGS.map((lang) => (
          <p key={lang} lang={lang}>
            {translate('web.browser.nojs', lang)}
          </p>
        ))}
      </div>
    </noscript>
  );
}
