// discord_app/modules/premium/file_upload/native/EclairUpsellPromoSheet.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import openUserSettings from "../../../user_settings/core/native/openUserSettings.tsx";
import EclairAnnouncementUtils from "../EclairAnnouncementUtils.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
const View = fn(17).View;
const Constants = fn(1071);
({ AnalyticsPages: hasOwnProperty, UserSettingsSections: closure_6 } = Constants);
const ContentDismissActionType = fn(5176).ContentDismissActionType;
const jsxProd = fn(21);
({ jsx: closure_8, jsxs: closure_9 } = jsxProd);
const createStyles = fn(5327);
let obj2 = { illustration: { alignItems: "center", gap: nativeDefault.space.PX_16 } };
let closure_10 = createStyles.createStyles(obj2);
const size = fn(2);
let result = size.fileFinishedImporting("modules/premium/file_upload/native/EclairUpsellPromoSheet.tsx");

export default function EclairUpsellPromoSheet(markAsDismissed) {
  markAsDismissed = markAsDismissed.markAsDismissed;
  let analyticsLocations;
  noop = undefined;
  onPress = undefined;
  const tmp = closure_10();
  analyticsLocations = analyticsLocations(7762)(analyticsLocations(7789).ECLAIR_UPSELL).analyticsLocations;
  dependencyMap = noop.useRef(ContentDismissActionType.AUTO_DISMISS);
  noop = noop.useRef(false);
  items = [markAsDismissed];
  const callback = noop.useCallback((arg0) => {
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
  const tmp2 = analyticsLocations(7762);
  const unmountEffect = markAsDismissed(5864).useUnmountEffect(() => {
    callback(ref.current);
  });
  const items1 = [callback, analyticsLocations];
  const callback1 = noop.useCallback(() => {
    callback(ContentDismissActionType.TAKE_ACTION);
    const obj2 = { screen: constants.PREMIUM, params: { analyticsLocations } };
    openUserSettings.openUserSettings(obj2);
  }, items1);
  let obj = markAsDismissed(5864);
  const items2 = [analyticsLocations(7789).ECLAIR_UPSELL];
  const tmp6 = analyticsLocations(10183);
  ({ loading, onPress } = analyticsLocations(10183)(
    true,
    callback1,
    onPress.PREMIUM_UPSELL_FILE_UPLOAD,
    undefined,
    items2,
  ));
  const items3 = [onPress];
  const items4 = [callback];
  const callback2 = noop.useCallback(() => {
    closure_2.current = ContentDismissActionType.TAKE_ACTION;
    onPress();
  }, items3);
  const callback3 = noop.useCallback(() => {
    callback(ContentDismissActionType.USER_DISMISS);
  }, items4);
  const tmp6Result = analyticsLocations(10183)(true, callback1, onPress.PREMIUM_UPSELL_FILE_UPLOAD, undefined, items2);
  const eclairAnnouncementCopy = markAsDismissed(20223).getEclairAnnouncementCopy(
    markAsDismissed(20224).EclairAnnouncementVariant.UPSELL,
  );
  ({ title, body } = eclairAnnouncementCopy);
  const obj3 = { illustration: null, title: null, description: null, onDismiss: null, actions: null };
  const obj4 = { style: tmp.illustration, children: null };
  const items5 = [
    closure_8(markAsDismissed(20217).FileUploadSpotIllustration, { accessible: false, resizeMode: "contain" }),
    closure_8(markAsDismissed(6968).Badge, { type: "beta", variant: "primary" }),
  ];
  obj4.children = items5;
  obj3.illustration = closure_9(callback, obj4);
  obj3.title = title;
  obj3.description = body;
  obj3.onDismiss = callback3;
  const obj5 = { grow: true, size: "lg", variant: "primary", loading, text: null, onPress: null };
  const intl = markAsDismissed(1114).intl;
  obj5.text = intl.string(markAsDismissed(1114).t["9CM5v9"]);
  let tmp12 = null;
  if (!loading) {
    tmp12 = callback2;
  }
  obj5.onPress = tmp12;
  obj3.actions = closure_8(markAsDismissed(5869).Button, obj5);
  return closure_8(markAsDismissed(10916).PromoSheet, obj3);
}
