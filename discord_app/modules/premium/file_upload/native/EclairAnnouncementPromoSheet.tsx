// discord_app/modules/premium/file_upload/native/EclairAnnouncementPromoSheet.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

const require = fn;
const View = fn(17).View;
const ContentDismissActionType = fn(5032).ContentDismissActionType;
const jsxProd = fn(21);
({ jsx: hasOwnProperty, jsxs: closure_6 } = jsxProd);
const createStyles = fn(5186);
const obj2 = { illustration: { alignItems: "center", gap: nativeDefault.space.PX_16 } };
let closure_7 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/premium/file_upload/native/EclairAnnouncementPromoSheet.tsx");

export default function EclairAnnouncementPromoSheet(markAsDismissed) {
  markAsDismissed = markAsDismissed.markAsDismissed;
  let callback;
  dependencyMap = callback.useRef(false);
  items = [markAsDismissed];
  callback = callback.useCallback((arg0) => {
    if (!ref.current) {
      tmp.current = true;
      markAsDismissed(arg0);
    }
  }, items);
  const tmp = closure_7();
  const unmountEffect = markAsDismissed(5717).useUnmountEffect(() => {
    callback(ContentDismissActionType.AUTO_DISMISS);
  });
  const items1 = [callback];
  const callback1 = callback.useCallback(() => {
    callback(ContentDismissActionType.USER_DISMISS);
  }, items1);
  const obj = markAsDismissed(5717);
  const eclairAnnouncementCopy = markAsDismissed(19765).getEclairAnnouncementCopy(
    markAsDismissed(19766).EclairAnnouncementVariant.SUBSCRIBER,
  );
  ({ title, body } = eclairAnnouncementCopy);
  const obj3 = { illustration: null, title: null, description: null, onDismiss: null, actions: null };
  const obj4 = { style: tmp.illustration, children: null };
  const items2 = [
    closure_5(markAsDismissed(19759).FileUploadSpotIllustration, { accessible: false, resizeMode: "contain" }),
    closure_5(markAsDismissed(6816).Badge, { type: "beta", variant: "expressive" }),
  ];
  obj4.children = items2;
  obj3.illustration = closure_6(View, obj4);
  obj3.title = title;
  obj3.description = body;
  obj3.onDismiss = callback1;
  const obj5 = { grow: true, size: "lg", variant: "primary", text: null, onPress: null };
  const intl = markAsDismissed(1113).intl;
  obj5.text = intl.string(markAsDismissed(1113).t["NX+WJN"]);
  obj5.onPress = callback1;
  obj3.actions = closure_5(markAsDismissed(5722).Button, obj5);
  return closure_5(markAsDismissed(10732).PromoSheet, obj3);
}
