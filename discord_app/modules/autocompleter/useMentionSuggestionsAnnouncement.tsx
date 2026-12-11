// === Module 13363: useMentionSuggestionsAnnouncement ===

// Module 13363 (useMentionSuggestionsAnnouncement)
import util from "util" /* 1113 */;
import shared from "shared" /* 5245 */;
import noop from "module_19" /* 19 */;

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/autocompleter/useMentionSuggestionsAnnouncement.tsx");

export default function useMentionSuggestionsAnnouncement(arg0, arg1, arg2) {
  closure_0 = arg0;
  closure_1 = arg1;
  noop = arg2;
  noop.useRef(null);
  items = [arg0, arg1, arg2];
  const effect = noop.useEffect(() => {
    if (wasCorrected) {
      if (null != query) {
        const current = ref.current;
        query = undefined;
        if (current != null) {
          query = current.query;
        }
        wasCorrected = query === tmp3;
        let num = 500;
        if (0 === closure_2) {
          num = 1500;
        }
        query = setTimeout(() => {
          closure_3.current = { query, resultCount: count, wasCorrected };
          const AccessibilityAnnouncer = shared.AccessibilityAnnouncer;
          const intl = util.intl;
          AccessibilityAnnouncer.announce(intl.formatToPlainString(util.t.VRczbQ, { count }), "polite");
        }, num);
        return () => clearTimeout(closure_1);
      }
    } else {
      ref.current = null;
    }
  }, items);
};
export const MENTION_SUGGESTIONS_ANNOUNCEMENT_DELAY_MS = 500;
export const MENTION_SUGGESTIONS_EMPTY_ANNOUNCEMENT_DELAY_MS = 1500;