// discord_app/modules/autocompleter/native/useMentionSuggestionsAnnouncement.tsx
import util from "../../../intl/index.native.tsx";
import AccessibilityAnnouncer2 from "../../../../discord_common/js/packages/design/components/AccessibilityAnnouncer/AccessibilityAnnouncer.android.tsx";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/autocompleter/native/useMentionSuggestionsAnnouncement.tsx");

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
          const AccessibilityAnnouncer = AccessibilityAnnouncer2.AccessibilityAnnouncer;
          const intl = util.intl;
          AccessibilityAnnouncer.announce(intl.formatToPlainString(util.t.VRczbQ, { count }), "polite");
        }, num);
        return () => clearTimeout(closure_1);
      }
    } else {
      ref.current = null;
    }
  }, items);
}
export const MENTION_SUGGESTIONS_ANNOUNCEMENT_DELAY_MS = 500;
export const MENTION_SUGGESTIONS_EMPTY_ANNOUNCEMENT_DELAY_MS = 1500;
