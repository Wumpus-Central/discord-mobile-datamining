// discord_app/modules/conjure/share/native/ConjureRecipientFrame.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import useWindowDimensionsDefault from "../../../screen/useWindowDimensions.native.tsx";
import _modDef4434 from "../../intl/ConjureUntranslated.messages.js";
import Stack_Stack from "../../../../design/components/Stack/native/Stack.native.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import ActivityIndicator_ActivityIndicator from "../../../../design/components/ActivityIndicator/native/ActivityIndicator.native.tsx";
import useConjureRecipientFrameDefault from "../useConjureRecipientFrame.tsx";
import useInlineFrameOAuthNavigationDefault from "../../../frames/native/useInlineFrameOAuthNavigation.tsx";
import FrameRenderTargetDefault from "../../../frames/native/FrameRenderTarget.tsx";
import FrameStackLevel from "../../../frames/FrameStackLevel.tsx";
import conjureShareIncludesDefault from "../conjureShareIncludes.tsx";
import conjurePublishIncludeIcons from "../../publish/native/conjurePublishIncludeIcons.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;

require = fn;
const View = fn(17).View;
const FrameLayoutModes = fn(5481).FrameLayoutModes;
const jsxProd = fn(21);
({ jsx: hasOwnProperty, jsxs: closure_6 } = jsxProd);
const createStyles = fn(5299);
let obj2 = {
  stage: {
    backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST,
    marginHorizontal: -nativeDefault.space.PX_16,
    justifyContent: "center",
  },
  notice: null,
  rows: null,
  row: null,
  name: null,
};
let obj3 = {
  backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST,
  marginHorizontal: -nativeDefault.space.PX_16,
  justifyContent: "center",
};
obj2.notice = { padding: nativeDefault.space.PX_12 };
let obj4 = { padding: nativeDefault.space.PX_12 };
obj2.rows = { backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE, borderRadius: nativeDefault.radii.sm };
let obj5 = { backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE, borderRadius: nativeDefault.radii.sm };
obj2.row = { padding: nativeDefault.space.PX_12 };
obj2.name = { flex: 1 };
let closure_7 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/share/native/ConjureRecipientFrame.tsx");

export default function ConjureRecipientFrame(shared) {
  const tmp3 = closure_7();
  ({ demo, state, frameId, retry } = useConjureRecipientFrameDefault(shared));
  let id = null;
  const tmp4 = useConjureRecipientFrameDefault(shared);
  if (!demo) {
    id = null;
    if ("ready" === state) {
      id = shared.shared.application.id;
    }
  }
  useInlineFrameOAuthNavigationDefault(id);
  const obj = { style: null, children: null };
  items = [tmp3.stage];
  items[1] = { height: 0.46 * useWindowDimensionsDefault().height };
  obj.style = items;
  if ("ready" === state) {
    const obj3 = { frameId, level: FrameStackLevel.FrameStackLevel.AboveAppContent, presentation: null };
    const obj4 = { layoutMode: FrameLayoutModes.FOCUSED };
    obj3.presentation = obj4;
    let tmp8Result = hasOwnProperty(FrameRenderTargetDefault, obj3);
    let tmp15 = require;
    const tmpResult = FrameRenderTargetDefault;
  } else if ("loading" === state) {
    tmp8Result = hasOwnProperty(ActivityIndicator_ActivityIndicator.ActivityIndicator, {});
    tmp15 = require;
  } else {
    tmp15 = require;
    const obj5 = { spacing: nativeDefault.space.PX_12, align: "center", style: tmp3.notice, children: null };
    const intl3 = util.intl;
    if ("pending" === state) {
      let ierTQT = _modDef4434.ierTQT;
    } else {
      const tmpResult2 = _modDef4434;
      ierTQT = demo ? tmpResult2.X0c9Bw : tmpResult2.yP8QfR;
    }
    const obj6 = {
      variant: "body-md/normal",
      color: "text-default",
      accessibilityRole: "alert",
      children: intl3.string(ierTQT),
    };
    const items1 = [hasOwnProperty(Text_Text.Text, obj6)];
    let tmp10Result3 = null;
    if ("failed" === state) {
      const obj7 = { variant: "secondary", size: "sm", text: null, onPress: null };
      const intl = tmp15(1114).intl;
      obj7.text = intl.string(tmp15(1114).t["5911Lb"]);
      obj7.onPress = retry;
      tmp10Result3 = hasOwnProperty(tmp15(5841).Button, obj7);
    }
    items1[1] = tmp10Result3;
    obj5.children = items1;
    tmp8Result = timestampProducer(Stack_Stack.Stack, obj5);
  }
  obj.children = tmp8Result;
  const children = [hasOwnProperty(View, obj)];
  let tmp10Result4 = null;
  if (demo) {
    const obj8 = { variant: "body-sm/normal", color: "text-subtle", style: tmp3.notice, children: null };
    const intl2 = tmp15(1114).intl;
    obj8.children = intl2.string(_modDef4434["cYSEh+"]);
    tmp10Result4 = hasOwnProperty(tmp15(5827).Text, obj8);
  }
  children[1] = tmp10Result4;
  return timestampProducer(View, { children });
}
export function ConjureShareIncludes(shared) {
  shared = shared.shared;
  const tmp = closure_7();
  _require = tmp;
  const arr = conjureShareIncludesDefault(shared.project, shared.application.name);
  let tmp4 = null;
  if (0 !== arr.length) {
    let obj = { spacing: nativeDefault.space.PX_8, children: null };
    const obj2 = { variant: "body-sm/medium", color: "text-subtle", children: null };
    const intl = require("util").intl;
    obj2.children = intl.string(_modDef4434.BqNMms);
    items = [closure_5(require("Text/Text").Text, obj2)];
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
          hasOwnProperty(conjurePublishIncludeIcons.INCLUDE_ICONS[icon], {
            size: "xs",
            color: nativeDefault.colors.ICON_MUTED,
          }),
          hasOwnProperty(Text_Text.Text, {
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
          tmp4Result = hasOwnProperty(Text_Text.Text, obj4);
        }
        items[2] = tmp4Result;
        obj.children = items;
        return timestampProducer(Stack_Stack.Stack, obj, icon);
      }),
    };
    items[1] = closure_5(View, obj3);
    obj.children = items;
    tmp4 = closure_6(require("Stack/Stack").Stack, obj);
  }
  return tmp4;
}
