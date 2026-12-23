// discord_app/modules/conjure/share/native/ConjureRecipientFrame.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import useWindowDimensionsDefault from "../../../screen/useWindowDimensions.native.tsx";
import _modDef1662 from "../../../../../_runtime/metro/01662__.js";
import _modDef4497 from "../../intl/ConjureUntranslated.messages.js";
import Stack_Stack from "../../../../design/components/Stack/native/Stack.native.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import timing_timing from "../../../../design/animation/reanimated/timing/timing.tsx";
import useConjureSharedProjectFrameDefault from "../useConjureSharedProjectFrame.tsx";
import useConjureRecipientFrameDefault from "../useConjureRecipientFrame.tsx";
import useConjureDemoProgressDefault from "../useConjureDemoProgress.tsx";
import useInlineFrameOAuthNavigationDefault from "../../../frames/native/useInlineFrameOAuthNavigation.tsx";
import conjureShareIncludesDefault from "../conjureShareIncludes.tsx";
import conjurePublishIncludeIcons from "../../publish/native/conjurePublishIncludeIcons.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";
import AccessibilityStore from "../../../a11y/AccessibilityStore.tsx";

const require = globalThis.__r;

require = fn;
function RevealVeil() {
  const tmp = closure_11();
  const sharedValue = require("../../../../../_runtime/metro/01662__.js").useSharedValue(1);
  _require = sharedValue;
  items = [sharedValue];
  const effect = noop.useEffect(() => {
    const result = _undefined.set(timing_timing.withTiming(0, { duration: 240 }));
    return () => c0(dependencyMap[7]).cancelAnimation(_undefined);
  }, items);
  const obj = require("../../../../../_runtime/metro/01662__.js");
  const items1 = [closure_12, sharedValue];
  _require = undefined;
  [tmp5, tmp6] = items1;
  class ConjureRecipientFrameTsx1 {
    constructor() {
      obj = { opacity: closure_0.get() };
      return obj;
    }
  }
  const items2 = [tmp6];
  ConjureRecipientFrameTsx1.__closure = items2;
  ConjureRecipientFrameTsx1.__workletHash = 573807664424;
  ConjureRecipientFrameTsx1.__initData = tmp5;
  const animatedStyle = require("../../../../../_runtime/metro/01662__.js").useAnimatedStyle(ConjureRecipientFrameTsx1);
  const obj3 = { pointerEvents: "none", style: null, accessible: false };
  const items3 = [tmp.revealVeil, animatedStyle];
  obj3.style = items3;
  return closure_7(_modDef1662.View, obj3);
}
get_ActivityIndicator = fn(17);
({ View: closure_4, StyleSheet } = get_ActivityIndicator);
const FrameLayoutModes = fn(5578).FrameLayoutModes;
const jsxProd = fn(21);
({ jsx: metroImportDefault, jsxs: closure_8, Fragment: closure_9 } = jsxProd);
const PX_48 = nativeDefault.space.PX_48;
const createStyles = fn(5396);
let obj2 = {
  noticeBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: nativeDefault.space.PX_8,
    marginHorizontal: -nativeDefault.space.PX_16,
    paddingHorizontal: nativeDefault.space.PX_12,
    paddingVertical: nativeDefault.space.PX_6,
    borderBottomWidth: 1,
  },
  previewNoticeBar: null,
  liveNoticeBar: null,
  noticeMeta: null,
  noticeText: null,
  stage: null,
  spinner: null,
  revealVeil: null,
  notice: null,
  loadingCard: null,
  progressTrack: null,
  progressFill: null,
  hint: null,
  rows: null,
  row: null,
  name: null,
};
let obj3 = {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  gap: nativeDefault.space.PX_8,
  marginHorizontal: -nativeDefault.space.PX_16,
  paddingHorizontal: nativeDefault.space.PX_12,
  paddingVertical: nativeDefault.space.PX_6,
  borderBottomWidth: 1,
};
obj2.previewNoticeBar = {
  backgroundColor: nativeDefault.colors.BACKGROUND_FEEDBACK_MOD_INFO,
  borderBottomColor: nativeDefault.colors.INLINENOTICE_BORDER_INFO,
};
let obj4 = {
  backgroundColor: nativeDefault.colors.BACKGROUND_FEEDBACK_MOD_INFO,
  borderBottomColor: nativeDefault.colors.INLINENOTICE_BORDER_INFO,
};
obj2.liveNoticeBar = {
  backgroundColor: nativeDefault.colors.BACKGROUND_FEEDBACK_MOD_POSITIVE,
  borderBottomColor: nativeDefault.colors.INLINENOTICE_BORDER_POSITIVE,
};
let obj5 = {
  backgroundColor: nativeDefault.colors.BACKGROUND_FEEDBACK_MOD_POSITIVE,
  borderBottomColor: nativeDefault.colors.INLINENOTICE_BORDER_POSITIVE,
};
obj2.noticeMeta = { flex: 1, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_6, minWidth: 0 };
obj2.noticeText = { flexShrink: 1 };
let obj6 = { flex: 1, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_6, minWidth: 0 };
obj2.stage = {
  backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST,
  marginHorizontal: -nativeDefault.space.PX_16,
  justifyContent: "center",
  overflow: "hidden",
};
obj2.spinner = { alignSelf: "center" };
let obj8 = {};
let merged = Object.assign(StyleSheet.absoluteFillObject);
obj8.backgroundColor = nativeDefault.colors.BACKGROUND_BASE_LOWEST;
obj2.revealVeil = obj8;
let obj7 = {
  backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST,
  marginHorizontal: -nativeDefault.space.PX_16,
  justifyContent: "center",
  overflow: "hidden",
};
obj2.notice = { padding: nativeDefault.space.PX_16, width: "100%", alignSelf: "center" };
let obj9 = { padding: nativeDefault.space.PX_16, width: "100%", alignSelf: "center" };
obj2.loadingCard = { padding: nativeDefault.space.PX_24, width: "100%", maxWidth: 300, alignSelf: "center" };
let size = {
  width: "100%",
  height: nativeDefault.space.PX_6,
  borderRadius: nativeDefault.radii.round,
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_STRONG,
  overflow: "hidden",
};
obj2.progressTrack = size;
let obj10 = { padding: nativeDefault.space.PX_24, width: "100%", maxWidth: 300, alignSelf: "center" };
obj2.progressFill = {
  height: "100%",
  borderRadius: nativeDefault.radii.round,
  backgroundColor: nativeDefault.colors.BACKGROUND_BRAND,
};
obj2.hint = { textAlign: "center" };
let obj11 = {
  height: "100%",
  borderRadius: nativeDefault.radii.round,
  backgroundColor: nativeDefault.colors.BACKGROUND_BRAND,
};
obj2.rows = { backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE, borderRadius: nativeDefault.radii.sm };
let obj12 = { backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE, borderRadius: nativeDefault.radii.sm };
obj2.row = { padding: nativeDefault.space.PX_12 };
obj2.name = { flex: 1 };
let closure_11 = createStyles.createStyles(obj2);
let closure_12 = {
  code: "(function ConjureRecipientFrameTsx1(){let[opacity]=this.__closure;return{opacity:opacity.get()};})",
};
size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/share/native/ConjureRecipientFrame.tsx");

export default function ConjureRecipientFrame(onClose) {
  onClose = onClose.onClose;
  const merged = Object.assign(onClose, Object.assign({ onClose: 0 }));
  const tmp4 = closure_11();
  ({ shared, guildId, channelId } = merged);
  ({ demo, frameId, attempt, state, retry, reset } = useConjureRecipientFrameDefault(merged));
  const tmp7 = useConjureDemoProgressDefault("pending" === state, attempt);
  const tmp5 = useConjureRecipientFrameDefault(merged);
  items = [AccessibilityStore];
  const obj2 = { guildId, channelId };
  const stateFromStores = onClose(504).useStateFromStores(items, () => useReducedMotion.useReducedMotion);
  const tmp10 = useConjureSharedProjectFrameDefault(shared.project, shared.application, obj2);
  importDefault = tmp10;
  const obj = onClose(504);
  const sharedFrameDestinationLabel = onClose(12821).useSharedFrameDestinationLabel(
    shared.project,
    shared.application,
    obj2,
  );
  let id = null;
  const obj3 = onClose(12821);
  if (!demo) {
    id = null;
    if ("ready" === state) {
      id = shared.application.id;
    }
  }
  useInlineFrameOAuthNavigationDefault(id);
  const items1 = [tmp4.noticeBar];
  const obj4 = { style: items1, children: null };
  items1[1] = demo ? tmp4.previewNoticeBar : tmp4.liveNoticeBar;
  const obj5 = { style: tmp4.noticeMeta, children: null };
  colors = tmp2(575).colors;
  const items2 = [
    closure_7(onClose(6136).CircleInformationIcon, {
      size: "xs",
      color: demo ? colors.ICON_FEEDBACK_INFO : colors.ICON_FEEDBACK_POSITIVE,
    }),
    ,
  ];
  let str2 = "text-feedback-positive";
  if (demo) {
    str2 = "text-feedback-info";
  }
  const obj7 = { variant: "body-xs/semibold", color: str2, children: null };
  const intl = tmp8(1114).intl;
  const tmp2Result = _modDef4497;
  obj7.children = intl.string(demo ? tmp2Result["SPpJ9/"] : tmp2Result.JIiqbR);
  items2[1] = closure_7(onClose(5923).Text, obj7);
  const obj8 = {
    variant: "body-xs/normal",
    color: "text-default",
    style: tmp4.noticeText,
    lineClamp: 1,
    children: null,
  };
  const intl2 = tmp8(1114).intl;
  const tmp2Result5 = _modDef4497;
  obj8.children = intl2.string(demo ? tmp2Result5.LNvYZ9 : tmp2Result5.JY8K8F);
  items2[2] = closure_7(onClose(5923).Text, obj8);
  obj5.children = items2;
  const items3 = [closure_8(closure_4, obj5)];
  if (demo) {
    if ("ready" === state) {
      const obj9 = {
        variant: "tertiary",
        size: "sm",
        icon: closure_7(tmp8(12837).RefreshIcon, { size: "xs" }),
        accessibilityLabel: null,
        onPress: null,
      };
      const intl4 = tmp8(1114).intl;
      obj9.accessibilityLabel = intl4.string(tmp2(4497)["jq/Gas"]);
      obj9.onPress = reset;
      let tmp17Result = closure_7(tmp8(8271).IconButton, obj9);
    }
    items3[1] = tmp17Result;
    obj4.children = items3;
    const items4 = [closure_8(closure_4, obj4)];
    const obj10 = { style: null, children: null };
    const items5 = [tmp4.stage];
    const obj11 = { height: 0.46 * useWindowDimensionsDefault().height };
    items5[1] = obj11;
    obj10.style = items5;
    if ("ready" === state) {
      const obj12 = { frameId, level: tmp8(12843).FrameStackLevel.AboveAppContent, presentation: null };
      const obj13 = { layoutMode: FrameLayoutModes.FOCUSED };
      obj12.presentation = obj13;
      const items6 = [closure_7(tmp2(12839), obj12)];
      let tmp17Result3 = null;
      if (!stateFromStores) {
        const _HermesInternal2 = HermesInternal;
        tmp17Result3 = closure_7(RevealVeil, {}, "" + frameId + ":" + attempt);
      }
      const obj14 = { children: null };
      items6[1] = tmp17Result3;
      obj14.children = items6;
      let tmp17Result4 = closure_8(closure_9, obj14);
      const tmp2Result6 = tmp2(12839);
    } else if ("loading" === state) {
      const obj15 = { style: tmp4.spinner, children: closure_7(tmp8(6865).ActivityIndicator, {}) };
      tmp17Result4 = closure_7(closure_4, obj15);
    } else {
      const obj16 = { spacing: tmp2(575).space.PX_12, align: "center", style: null, children: null };
      if (tmp6) {
        obj16.style = tmp4.loadingCard;
        const obj17 = { application: shared.application, size: PX_48, radius: tmp2(575).radii.sm };
        const items7 = [closure_7(tmp2(12242), obj17), , ,];
        const obj18 = {
          variant: "body-md/medium",
          color: "text-strong",
          accessibilityLiveRegion: "polite",
          children: tmp7.label,
        };
        items7[1] = closure_7(tmp8(5923).Text, obj18);
        const obj19 = {
          style: tmp4.progressTrack,
          accessible: true,
          accessibilityRole: "progressbar",
          accessibilityLabel: tmp7.label,
          accessibilityValue: null,
          children: null,
        };
        const range = { min: 0, max: 100, now: tmp7.progress };
        obj19.accessibilityValue = range;
        const obj20 = { style: null };
        const items8 = [tmp4.progressFill];
        const obj21 = { width: null };
        const _HermesInternal = HermesInternal;
        obj21.width = "" + tmp7.progress + "%";
        items8[1] = obj21;
        obj20.style = items8;
        obj19.children = closure_7(closure_4, obj20);
        items7[2] = closure_7(closure_4, obj19);
        let tmp17Result5 = null;
        if (tmp7.showSlowHint) {
          const obj22 = { variant: "body-xs/normal", color: "text-muted", style: tmp4.hint, children: null };
          const intl7 = tmp8(1114).intl;
          obj22.children = intl7.string(tmp2(4497).N6PmyL);
          tmp17Result5 = closure_7(tmp8(5923).Text, obj22);
        }
        items7[3] = tmp17Result5;
        obj16.children = items7;
        let tmp23 = obj16;
        const tmp2Result7 = tmp2(12242);
      } else {
        obj16.style = tmp4.notice;
        const intl5 = tmp8(1114).intl;
        const tmp2Result8 = tmp2(4497);
        const obj23 = {
          variant: "body-md/normal",
          color: "text-default",
          accessibilityRole: "alert",
          children: intl5.string(demo ? tmp2Result8.X0c9Bw : tmp2Result8.yP8QfR),
        };
        const items9 = [closure_7(tmp8(5923).Text, obj23)];
        const obj24 = { variant: "secondary", size: "sm", text: null, onPress: null };
        const intl6 = tmp8(1114).intl;
        obj24.text = intl6.string(tmp8(1114).t["5911Lb"]);
        obj24.onPress = retry;
        items9[1] = closure_7(tmp8(5937).Button, obj24);
        obj16.children = items9;
        tmp23 = obj16;
      }
      tmp17Result4 = closure_8(tmp8(5922).Stack, tmp23);
    }
    const obj25 = { children: null };
    obj10.children = tmp17Result4;
    items4[1] = closure_7(closure_4, obj10);
    obj25.children = items4;
    return closure_8(closure_4, obj25);
  }
  tmp17Result = null;
  if (!demo) {
    tmp17Result = null;
    if (null != tmp10) {
      let stringResult = sharedFrameDestinationLabel;
      if (sharedFrameDestinationLabel == null) {
        const intl3 = tmp8(1114).intl;
        stringResult = intl3.string(tmp8(1114).t["Cia+A8"]);
      }
      const obj26 = {
        variant: "primary",
        size: "sm",
        text: stringResult,
        onPress() {
          if (onClose != null) {
            tmp();
          }
          closure_1();
        },
      };
      tmp17Result = closure_7(tmp8(5937).Button, obj26);
    }
  }
  const obj6 = { size: "xs", color: demo ? colors.ICON_FEEDBACK_INFO : colors.ICON_FEEDBACK_POSITIVE };
}
export function ConjureShareIncludes(shared) {
  shared = shared.shared;
  const tmp = closure_11();
  _require = tmp;
  const arr = conjureShareIncludesDefault(shared.project, shared.application.name);
  let tmp4 = null;
  if (0 !== arr.length) {
    let obj = { spacing: nativeDefault.space.PX_8, children: null };
    const obj2 = { variant: "body-sm/medium", color: "text-subtle", children: null };
    const intl = require("util").intl;
    obj2.children = intl.string(_modDef4497.BqNMms);
    items = [closure_7(require("Text/Text").Text, obj2)];
    const obj3 = {
      style: tmp.rows,
      children: arr.map((children) => {
        ({ icon, hint } = children);
        const obj = {
          direction: "horizontal",
          align: "center",
          spacing: nativeDefault.space.PX_8,
          style: closure_0.row,
          children: null,
        };
        items = [
          metroImportDefault(conjurePublishIncludeIcons.INCLUDE_ICONS[icon], {
            size: "xs",
            color: nativeDefault.colors.ICON_MUTED,
          }),
          metroImportDefault(Text_Text.Text, {
            variant: "body-md/medium",
            color: "text-default",
            style: closure_0.name,
            lineClamp: 1,
            children: children.label,
          }),
        ];
        let tmp4Result = null;
        if (null != hint) {
          const obj4 = { variant: "body-xs/normal", color: "text-subtle", children: hint };
          tmp4Result = metroImportDefault(Text_Text.Text, obj4);
        }
        items[2] = tmp4Result;
        obj.children = items;
        return React5(Stack_Stack.Stack, obj, icon);
      }),
    };
    items[1] = closure_7(closure_4, obj3);
    obj.children = items;
    tmp4 = closure_8(require("Stack/Stack").Stack, obj);
  }
  return tmp4;
}
