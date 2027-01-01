// discord_app/modules/conjure/title_bar/native/ConjureYouScreenButton.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import Link from "../../../../../_runtime/01510_Link.js";
import _modDef4499 from "../../intl/ConjureUntranslated.messages.js";
import MagicWandIcon from "../../../../design/components/Icon/native/redesign/generated/MagicWandIcon.tsx";
import useConjureWandStatusDefault from "useConjureWandStatus.tsx";
import useConjureCopyTooltipDefault from "../../remix/native/useConjureCopyTooltip.tsx";
import YouScreenNavIconDefault from "../../../main_tabs_v2/native/tabs/you/YouScreenNavIcon.tsx";
import getIconSize from "../../../../../discord_common/js/packages/design/components/Icon/getIconSize.tsx";
import ConjureWorkingWandDefault from "ConjureWorkingWand.tsx";
import openConjureProjectsSheetDefault from "../../projects/native/openConjureProjectsSheet.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
const View = fn(17).View;
const jsx = fn(21).jsx;
const createStyles = fn(5398);
let obj = { dot: { backgroundColor: nativeDefault.colors.BACKGROUND_BRAND } };
let closure_6 = createStyles.createStyles(obj);
let obj3 = { backgroundColor: nativeDefault.colors.BACKGROUND_BRAND };
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/title_bar/native/ConjureYouScreenButton.tsx");

export default noop.memo(function ConjureYouScreenButton() {
  const tmp = closure_6();
  ({ working, hasBadge, accessibilityLabel } = useConjureWandStatusDefault());
  const tmp4 = useConjureWandStatusDefault();
  const isFocused = Link.useIsFocused();
  const ref = noop.useRef(null);
  useConjureCopyTooltipDefault(ref, { focused: isFocused, position: "top" });
  const obj2 = { ref, collapsable: false, children: null };
  const obj3 = {
    IconComponent: null,
    icon: null,
    accessibilityLabel: null,
    label: null,
    onPress: null,
    showRedDot: null,
    dotStyle: null,
  };
  obj3.IconComponent = MagicWandIcon.MagicWandIcon;
  let tmp9Result;
  if (working) {
    const obj4 = { size: getIconSize.ICON_SIZE.md, paused: !isFocused };
    tmp9Result = jsx(ConjureWorkingWandDefault, { size: getIconSize.ICON_SIZE.md, paused: !isFocused });
    const tmp2Result = ConjureWorkingWandDefault;
  }
  obj3.icon = tmp9Result;
  obj3.accessibilityLabel = accessibilityLabel;
  const intl = util.intl;
  obj3.label = intl.string(_modDef4499.uk6jhJ);
  obj3.onPress = openConjureProjectsSheetDefault;
  obj3.showRedDot = hasBadge;
  obj3.dotStyle = tmp.dot;
  obj2.children = jsx(YouScreenNavIconDefault, {
    IconComponent: null,
    icon: null,
    accessibilityLabel: null,
    label: null,
    onPress: null,
    showRedDot: null,
    dotStyle: null,
  });
  return (
    <View ref={ref} collapsable={false}>
      {null}
    </View>
  );
});
