// discord_app/modules/syntax_highlighting/CodeBlockLanguageUtils.tsx
import CodeBlockLanguages from "../../../discord_common/js/shared/shared-constants/CodeBlockLanguages.tsx";
import size from "../../../_runtime/metro/00002__.js";

const re2 = /^[a-z0-9_+\-.#]+$/;
const items = [
  ...CodeBlockLanguages.CODE_BLOCK_LANGUAGES,
  ...Object.keys(CodeBlockLanguages.CODE_BLOCK_LANGUAGE_ALIASES),
];
const result = size.fileFinishedImporting("modules/syntax_highlighting/CodeBlockLanguageUtils.tsx");

export const AVAILABLE_LANGUAGES = CodeBlockLanguages.CODE_BLOCK_LANGUAGES;
export const AVAILABLE_LANGUAGES_AND_ALIASES = new Set(items);
export function resolveLanguage(lang) {
  if (null != lang) {
    const formatted = lang.toLowerCase();
    if (re2.test(formatted)) {
      const CODE_BLOCK_LANGUAGES = CodeBlockLanguages.CODE_BLOCK_LANGUAGES;
      if (CODE_BLOCK_LANGUAGES.has(formatted)) {
        return formatted;
      } else {
        const tmp5 = CodeBlockLanguages.CODE_BLOCK_LANGUAGE_ALIASES[formatted];
        let tmp6;
        if (null != tmp5) {
          const CODE_BLOCK_LANGUAGES2 = CodeBlockLanguages.CODE_BLOCK_LANGUAGES;
          if (CODE_BLOCK_LANGUAGES2.has(tmp5)) {
            tmp6 = tmp5;
          }
        }
        return tmp6;
      }
    }
  }
}
