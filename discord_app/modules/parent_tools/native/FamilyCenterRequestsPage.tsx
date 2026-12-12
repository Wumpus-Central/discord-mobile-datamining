// discord_app/modules/parent_tools/native/FamilyCenterRequestsPage.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../intl/index.native.tsx";
import _modDef2881 from "../FamilyCenter.messages.js";
import Text_Text from "../../../design/components/Text/native/Text.tsx";
import common_SafeAreaView from "../../../components_native/common/SafeAreaView.tsx";
import useUserLinks from "../hooks/useUserLinks.tsx";
import useHelpLineVisibility from "../hooks/useHelpLineVisibility.tsx";
import useAgeSpecificText from "../hooks/useAgeSpecificText.tsx";
import useIsParentExperienceDefault from "../hooks/useIsParentExperience.tsx";
import useShowParentAgeLockoutDefault from "../hooks/useShowParentAgeLockout.tsx";
import FamilyCenterParentalConsentNoticeDefault from "FamilyCenterParentalConsentNotice.tsx";
import FamilyCenterAcceptedLinksDefault from "FamilyCenterAcceptedLinks.tsx";
import FamilyCenterPendingLinksDefault from "FamilyCenterPendingLinks.tsx";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
function FamilyCenterMaxConnectionsBlurb() {
  const tmp = closure_10();
  const hasMaxConnections = useUserLinks.useHasMaxConnections();
  useAgeSpecificText;
  const intl = util.intl;
  intl.formatToPlainString(_modDef2881["1/PzIj"], {
    maxConnections: useIsParentExperienceDefault() ? hasOwnProperty : timestampProducer,
  });
  const intl2 = util.intl;
  let tmp10 = null;
  if (hasMaxConnections) {
    const obj2 = { style: tmp.container, children: null };
    const obj3 = { variant: "footnote/medium", color: "text-muted", children: tmp9 };
    obj2.children = React5(Text_Text.Text, obj3);
    tmp10 = React5(React3, obj2);
  }
  return tmp10;
}
function FamilyCenterHelpLineInfo() {
  const tmp = closure_12();
  const shouldShowHelplineLink = useHelpLineVisibility.useShouldShowHelplineLink();
  const shouldShowThroughlineLink = useHelpLineVisibility.useShouldShowThroughlineLink();
  if (shouldShowHelplineLink) {
    const intl2 = util.intl;
    let formatResult = intl2.format(_modDef2881["KOwsf/"], {
      helpLink: "https://support.discord.com/hc/articles/7925648993943-Crisis-Text-Line",
    });
  } else {
    formatResult = null;
    if (shouldShowThroughlineLink) {
      const intl = util.intl;
      const obj3 = { helpLink: THROUGHLINE_URL };
      formatResult = intl.format(_modDef2881["6tsC8u"], obj3);
    }
  }
  let tmp10 = null;
  if (!tmp7) {
    tmp10 = null;
    if (null != formatResult) {
      const obj4 = { style: tmp.container, children: null };
      const obj5 = { style: tmp.supportHeader, variant: "heading-xs/semibold", children: null };
      const intl3 = util.intl;
      obj5.children = intl3.string(_modDef2881["7/tVhv"]);
      items = [React5(Text_Text.Text, obj5)];
      const obj6 = { variant: "body-xs/medium", color: "text-muted", children: formatResult };
      items[1] = React5(Text_Text.Text, obj6);
      obj4.children = items;
      tmp10 = React6(React3, obj4);
    }
  }
  return tmp10;
}
get_ActivityIndicator = fn(17);
({ View: c3, ScrollView: closure_4 } = get_ActivityIndicator);
const FamilyCenterConstants = fn(8347);
({ MAX_PARENT_TO_TEEN_ACTIVE_CONNECTIONS: hasOwnProperty, MAX_TEEN_TO_PARENT_ACTIVE_CONNECTIONS: closure_6 } =
  FamilyCenterConstants);
const THROUGHLINE_URL = fn(11727).THROUGHLINE_URL;
const jsxProd = fn(21);
({ jsx: closure_8, jsxs: closure_9 } = jsxProd);
let createStyles = fn(5244);
let obj2 = {
  container: {
    display: "flex",
    paddingTop: nativeDefault.space.PX_12,
    marginTop: nativeDefault.space.PX_12,
    borderTopColor: nativeDefault.colors.BORDER_SUBTLE,
    borderTopWidth: 1,
  },
};
let closure_10 = createStyles.createStyles(obj2);
createStyles = fn(5244);
let obj5 = { container: null, supportHeader: null };
let obj3 = {
  display: "flex",
  paddingTop: nativeDefault.space.PX_12,
  marginTop: nativeDefault.space.PX_12,
  borderTopColor: nativeDefault.colors.BORDER_SUBTLE,
  borderTopWidth: 1,
};
obj5.container = { display: "flex", marginTop: nativeDefault.space.PX_16 };
let obj6 = { display: "flex", marginTop: nativeDefault.space.PX_16 };
obj5.supportHeader = { marginBottom: nativeDefault.space.PX_4 };
let closure_12 = createStyles.createStyles(obj5);
createStyles = fn(5244);
const obj9 = { scrollView: { flex: 1 }, container: null };
const obj7 = { marginBottom: nativeDefault.space.PX_4 };
obj9.container = { paddingHorizontal: nativeDefault.space.PX_16, paddingBottom: nativeDefault.space.PX_16 };
let closure_14 = createStyles.createStyles(obj9);
const size = fn(2);
const result = size.fileFinishedImporting("modules/parent_tools/native/FamilyCenterRequestsPage.tsx");

export default function FamilyCenterRequestsPage() {
  const tmp = closure_14();
  const obj = { style: tmp.scrollView, children: null };
  const obj2 = { style: tmp.container, children: null };
  items = [React5(FamilyCenterParentalConsentNoticeDefault, {}), , , , ,];
  const obj3 = { bottom: true, children: null };
  items[1] = React5(importDefault(useShowParentAgeLockoutDefault() ? 16943 : 16991), {});
  items[2] = React5(FamilyCenterAcceptedLinksDefault, {});
  items[3] = React5(FamilyCenterPendingLinksDefault, {});
  items[4] = React5(FamilyCenterMaxConnectionsBlurb, {});
  items[5] = React5(FamilyCenterHelpLineInfo, {});
  obj2.children = items;
  obj3.children = React6(React3, obj2);
  obj.children = React5(common_SafeAreaView.SafeAreaPaddingView, obj3);
  return React5(React4, obj);
}
