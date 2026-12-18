// discord_app/modules/checkout/native/gifting/UnifiedGiftModalSuccessScreen.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import asyncRequireImpl from "../../../../../_runtime/02127_asyncRequireImpl.js";
import ModalActionCreatorsDefault from "../../../../actions/ModalActionCreators.tsx";
import openUserSettings from "../../../user_settings/core/native/openUserSettings.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
const View = fn(17).View;
const UserSettingsSections = fn(1071).UserSettingsSections;
const jsxProd = fn(21);
({ jsx: metroImportDefault, jsxs: closure_8 } = jsxProd);
const createStyles = fn(5327);
let obj2 = {
  alertContainer: {
    paddingHorizontal: nativeDefault.space.PX_24,
    paddingBottom: nativeDefault.space.PX_24,
    alignItems: "center",
  },
  image: { position: "relative", top: -50 },
  imageLoading: null,
  art: null,
  artLoading: null,
  title: null,
  description: null,
};
let obj3 = {
  paddingHorizontal: nativeDefault.space.PX_24,
  paddingBottom: nativeDefault.space.PX_24,
  alignItems: "center",
};
obj2.imageLoading = { borderRadius: nativeDefault.radii.sm, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW };
obj2.art = { width: 216, height: 115 };
let obj4 = { borderRadius: nativeDefault.radii.sm, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW };
obj2.artLoading = { borderRadius: nativeDefault.radii.sm, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE };
let obj5 = { borderRadius: nativeDefault.radii.sm, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE };
obj2.title = { marginTop: -nativeDefault.space.PX_24, marginBottom: nativeDefault.space.PX_8 };
let obj6 = { marginTop: -nativeDefault.space.PX_24, marginBottom: nativeDefault.space.PX_8 };
obj2.description = { marginBottom: nativeDefault.space.PX_24 };
let closure_9 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/checkout/native/gifting/UnifiedGiftModalSuccessScreen.tsx");

export default function UnifiedGiftModalSuccessScreen(giftBadgeProgress) {
  giftBadgeProgress = giftBadgeProgress.giftBadgeProgress;
  const onClose = giftBadgeProgress.onClose;
  dependencyMap = undefined;
  const tmp = closure_9();
  [tmp3, c2] = noop.useState(false);
  const tmp6 = giftBadgeProgress(14102).GIFT_STYLE_IMG[giftBadgeProgress.giftStyle];
  items = [giftBadgeProgress, onClose];
  const callback = noop.useCallback(() => {
    onClose();
    if (null != giftBadgeProgress) {
      const obj2 = { giftBadgeProgress: tmp2 };
      ModalActionCreatorsDefault.pushLazy(
        asyncRequireImpl(14113, dependencyMap.paths),
        obj2,
        "collectibles_shop_gift_badge_modal",
      );
    }
  }, items);
  const items1 = [onClose];
  const callback1 = noop.useCallback(() => {
    onClose();
    openUserSettings.openUserSettings({ screen: UserSettingsSections.PREMIUM_GIFTING, params: {} });
  }, items1);
  let obj = { onClose: callback, noDefaultButtons: true, style: tmp.alertContainer, children: null };
  let tmp13Result = null != tmp6;
  const tmp10 = onClose;
  const tmp2 = _slicedToArray(noop.useState(false), 2);
  if (tmp13Result) {
    const items2 = [tmp.image];
    let imageLoading = !tmp3;
    if (!tmp3) {
      imageLoading = tmp.imageLoading;
    }
    let obj2 = { style: null, children: null };
    items2[1] = imageLoading;
    obj2.style = items2;
    const obj3 = { source: tmp6, style: null, fadeDuration: 0, onLoad: null };
    const items3 = [tmp.art];
    let artLoading = !tmp3;
    if (!tmp3) {
      artLoading = tmp.artLoading;
    }
    items3[1] = artLoading;
    obj3.style = items3;
    obj3.onLoad = function onLoad() {
      return _undefined(true);
    };
    obj2.children = closure_7(tmp10(6051), obj3);
    tmp13Result = closure_7(View, obj2);
    const tmp10Result = tmp10(6051);
  }
  const items4 = [tmp13Result, , ,];
  const obj4 = { variant: "heading-lg/semibold", style: tmp.title, children: null };
  const intl = tmp4(1114).intl;
  obj4.children = intl.string(giftBadgeProgress(1114).t.MqZXbv);
  items4[1] = closure_7(giftBadgeProgress(5855).Text, obj4);
  const obj5 = { variant: "body-md/medium", style: tmp.description, children: null };
  const intl2 = tmp4(1114).intl;
  obj5.children = intl2.format(giftBadgeProgress(1114).t.YS2J4S, { onClick: callback1 });
  items4[2] = closure_7(giftBadgeProgress(5855).Text, obj5);
  const obj6 = { onPress: callback, text: null, textVariant: "body-md/semibold", grow: true };
  const intl3 = tmp4(1114).intl;
  if (null != giftBadgeProgress) {
    let cpT0Cq = tmp4(1114).t.PDTjLN;
  } else {
    cpT0Cq = tmp4(1114).t.cpT0Cq;
  }
  obj6.text = intl3.string(cpT0Cq);
  items4[3] = closure_7(giftBadgeProgress(5870).BaseTextButton, obj6);
  obj.children = items4;
  return closure_8(onClose(5887), obj);
}
