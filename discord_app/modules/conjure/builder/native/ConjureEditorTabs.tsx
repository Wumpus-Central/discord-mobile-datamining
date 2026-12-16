// discord_app/modules/conjure/builder/native/ConjureEditorTabs.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import _modDef4451 from "../../intl/ConjureUntranslated.messages.js";
import conjurePreviewTargets from "../../preview/conjurePreviewTargets.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;

require = fn;
get_ActivityIndicator = fn(17);
({ ScrollView: c3, View: closure_4 } = get_ActivityIndicator);
const jsxProd = fn(21);
({ jsx: hasOwnProperty, jsxs: closure_6 } = jsxProd);
const createStyles = fn(5310);
let obj2 = {
  scroll: { flexGrow: 0 },
  strip: {
    flexGrow: 1,
    justifyContent: "center",
    paddingHorizontal: nativeDefault.space.PX_16,
    paddingVertical: nativeDefault.space.PX_4,
    gap: nativeDefault.space.PX_8,
  },
  tab: null,
};
let obj3 = {
  flexGrow: 1,
  justifyContent: "center",
  paddingHorizontal: nativeDefault.space.PX_16,
  paddingVertical: nativeDefault.space.PX_4,
  gap: nativeDefault.space.PX_8,
};
obj2.tab = {
  flexDirection: "row",
  alignItems: "center",
  gap: nativeDefault.space.PX_8,
  minHeight: nativeDefault.space.PX_32,
  paddingHorizontal: nativeDefault.space.PX_8,
  paddingVertical: nativeDefault.space.PX_4,
};
let closure_7 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/builder/native/ConjureEditorTabs.tsx");

export default function ConjureEditorTabs(arg0) {
  ({ targets, activeTarget, projectName: require, onSelect: importDefault } = arg0);
  c3 = undefined;
  const tmp = closure_7();
  dependencyMap = tmp;
  let previewTargetKeyResult = null;
  if (null != activeTarget) {
    previewTargetKeyResult = conjurePreviewTargets.previewTargetKey(activeTarget);
  }
  c3 = previewTargetKeyResult;
  let obj2 = {
    horizontal: true,
    showsHorizontalScrollIndicator: false,
    alwaysBounceHorizontal: false,
    style: tmp.scroll,
    contentContainerStyle: tmp.strip,
    accessibilityRole: "tablist",
    accessibilityLabel: null,
    children: null,
  };
  const intl = util.intl;
  obj2.accessibilityLabel = intl.string(_modDef4451.I2ucou);
  obj2.children = targets.map((item) => {
    closure_0 = item;
    const previewTargetKeyResult = require("conjurePreviewTargets").previewTargetKey(item);
    const obj = require("conjurePreviewTargets");
    const obj2 = require("conjurePreviewTabIcon");
    const obj3 = {
      style: tab.tab,
      accessibilityRole: "tab",
      accessibilityState: { selected: previewTargetKeyResult === c3 },
      onPress() {
        return importDefault(closure_0);
      },
      children: null,
    };
    const previewTabIconResult = require("conjurePreviewTabIcon").previewTabIcon(item);
    colors = require("native").colors;
    const obj4 = {
      importantForAccessibility: "no-hide-descendants",
      accessibilityElementsHidden: true,
      children: closure_1_5(previewTabIconResult, {
        size: "xs",
        color: previewTargetKeyResult === c3 ? colors.TEXT_DEFAULT : colors.TEXT_MUTED,
      }),
    };
    items = [closure_1_5(closure_1_4, obj4)];
    let str = "text-muted";
    if (previewTargetKeyResult === c3) {
      str = "text-default";
    }
    const obj6 = { variant: "body-sm/medium", color: str, lineClamp: 1, children: null };
    const obj5 = { size: "xs", color: previewTargetKeyResult === c3 ? colors.TEXT_DEFAULT : colors.TEXT_MUTED };
    const tmp7 = require("AnimatedPressableOpacity");
    obj6.children = require("conjurePreviewTargets").getPreviewTabLabel(item, closure_0);
    items[1] = closure_1_5(require("Text/Text").Text, obj6);
    obj3.children = items;
    return closure_1_6(tmp7, obj3, previewTargetKeyResult);
  });
  return closure_5(c3, obj2);
}
