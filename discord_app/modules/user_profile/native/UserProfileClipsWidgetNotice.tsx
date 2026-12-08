// === Module 16600: UserProfileClipsWidgetNotice ===

// Module 16600 (UserProfileClipsWidgetNotice)
import useUserProfileWidgetsDefault from "useUserProfileWidgets" /* 14890 */;
import BoardWidgetUtils from "BoardWidgetUtils" /* 15013 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
const ClipsWidgetNoticeVariant = { EDIT: "EDIT", REORDER: "REORDER" };
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_profile/native/UserProfileClipsWidgetNotice.tsx");

export default function _default(variant) {
  variant = variant.variant;
  let obj = dependencyMap;
  const tmp = useUserProfileWidgetsDefault(variant.userId);
  _require = tmp;
  items = [tmp];
  if (!noop.useMemo(() => BoardWidgetUtils.hasClipsGalleryWidget(closure_0), items)) {
    return null;
  } else {
    if (obj.EDIT === variant) {
      const intl2 = tmp3(1113).intl;
      let stringResult = intl2.string(tmp3(1113).t.YNkH4t);
    } else if (tmp4.REORDER === variant) {
      const intl = tmp3(1113).intl;
      stringResult = intl.string(tmp3(1113).t.kHGYj3);
    }
    obj = { type: "info", role: "none", message: stringResult };
    jsx(require("InlineNotice").InlineNotice, { type: "info", role: "none", message: stringResult });
  }
};
export { ClipsWidgetNoticeVariant };