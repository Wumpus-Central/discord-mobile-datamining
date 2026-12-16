// discord_app/intl/improperGetEnglishIntlMessageText.tsx
import util from "index.native.tsx";
import _mod1154 from "../../_runtime/metro/01154__.js";
import size from "../../_runtime/metro/00002__.js";

const result = size.fileFinishedImporting("intl/improperGetEnglishIntlMessageText.tsx");

export function improperGetEnglishIntlMessageText(CALL_FEEDBACK_OPTION_OTHER) {
  ({ intl, t } = util);
  const obj = _mod1154;
  intl.currentLocale = intl.currentLocale;
  return intl.string(t[obj.runtimeHashMessageKey(obj, CALL_FEEDBACK_OPTION_OTHER)]);
}
