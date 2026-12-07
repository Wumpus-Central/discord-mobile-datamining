// discord_app/modules/premium/file_upload/native/EclairUpsellPromoSheet.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import openUserSettings from "../../../user_settings/core/native/openUserSettings.tsx";
import usePremiumFeatureUpsellGetNitroDefault from "../../roadblocks/native/hooks/usePremiumFeatureUpsellGetNitro.tsx";
import EclairAnnouncementUtils from "../EclairAnnouncementUtils.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
const View = fn(17).View;
const Constants = fn(1071);
({ AnalyticsPages: hasOwnProperty, UserSettingsSections: closure_6 } = Constants);
const ContentDismissActionType = fn(5032).ContentDismissActionType;
const jsxProd = fn(21);
({ jsx: closure_8, jsxs: closure_9 } = jsxProd);
const createStyles = fn(5186);
const obj2 = { illustration: { alignItems: "center", gap: nativeDefault.space.PX_16 } };
let closure_10 = createStyles.createStyles(obj2);
const size = fn(2);
let result = size.fileFinishedImporting("modules/premium/file_upload/native/EclairUpsellPromoSheet.tsx");

export default function EclairUpsellPromoSheet(markAsDismissed) {
  markAsDismissed = markAsDismissed.markAsDismissed;
  let callback;
  onPress = undefined;
  importDefault = callback.useRef(ContentDismissActionType.AUTO_DISMISS);
  dependencyMap = callback.useRef(false);
  items = [markAsDismissed];
  callback = callback.useCallback((arg0) => {
    if (!ref2.current) {
      tmp.current = true;
      let tmp4 = arg0 !== ContentDismissActionType.TAKE_ACTION;
      if (tmp4) {
        tmp4 = ref.current !== tmp3.TAKE_ACTION;
      }
      if (!tmp4) {
        const result = EclairAnnouncementUtils.dismissEclairAnnouncementAfterUpsellAction();
      }
      markAsDismissed(arg0);
    }
  }, items);
  const tmp = closure_10();
  const unmountEffect = markAsDismissed(5717).useUnmountEffect(() => {
    callback(ref.current);
  });
  const items1 = [callback];
  const callback1 = callback.useCallback(() => {
    callback(ContentDismissActionType.TAKE_ACTION);
    openUserSettings.openUserSettings({ screen: constants2.PREMIUM });
  }, items1);
  let obj = markAsDismissed(5717);
  ({ loading, onPress } = usePremiumFeatureUpsellGetNitroDefault(
    true,
    callback1,
    constants.PREMIUM_UPSELL_FILE_UPLOAD,
  ));
  const items2 = [onPress];
  const items3 = [callback];
  const callback2 = callback.useCallback(() => {
    closure_1.current = ContentDismissActionType.TAKE_ACTION;
    onPress();
  }, items2);
  const callback3 = callback.useCallback(() => {
    callback(ContentDismissActionType.USER_DISMISS);
  }, items3);
  const tmp5 = usePremiumFeatureUpsellGetNitroDefault(true, callback1, constants.PREMIUM_UPSELL_FILE_UPLOAD);
  const eclairAnnouncementCopy = markAsDismissed(19765).getEclairAnnouncementCopy(
    markAsDismissed(19766).EclairAnnouncementVariant.UPSELL,
  );
  ({ title, body } = eclairAnnouncementCopy);
  const obj3 = { illustration: null, title: null, description: null, onDismiss: null, actions: null };
  const obj4 = { style: tmp.illustration, children: null };
  const items4 = [
    closure_8(markAsDismissed(19759).FileUploadSpotIllustration, { accessible: false, resizeMode: "contain" }),
    closure_8(markAsDismissed(6816).Badge, { type: "beta", variant: "expressive" }),
  ];
  obj4.children = items4;
  obj3.illustration = closure_9(onPress, obj4);
  obj3.title = title;
  obj3.description = body;
  obj3.onDismiss = callback3;
  const obj5 = { grow: true, size: "lg", variant: "primary", loading, text: null, onPress: null };
  const intl = markAsDismissed(1113).intl;
  obj5.text = intl.string(markAsDismissed(1113).t["9CM5v9"]);
  let tmp10 = null;
  if (!loading) {
    tmp10 = callback2;
  }
  obj5.onPress = tmp10;
  obj3.actions = closure_8(markAsDismissed(5722).Button, obj5);
  return closure_8(markAsDismissed(10732).PromoSheet, obj3);
}
