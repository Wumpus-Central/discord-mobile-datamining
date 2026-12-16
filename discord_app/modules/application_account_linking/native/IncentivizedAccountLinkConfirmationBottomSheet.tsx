// === Module 20111: IncentivizedAccountLinkConfirmationBottomSheet ===

// Module 20111 (IncentivizedAccountLinkConfirmationBottomSheet)
import nativeDefault from "native" /* 575 */;
import util from "util" /* 1114 */;
import HelpdeskUtilsDefault from "HelpdeskUtils" /* 2196 */;
import _modDef3931 from "module_3931" /* 3931 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5740 */;
import components_Button_Button from "components/Button/Button" /* 5845 */;
import LinkingDefault from "Linking" /* 6019 */;
import WindowLaunchIcon from "WindowLaunchIcon" /* 14846 */;
import IncentivizedAccountLinkConfirmationPromoSheetDefault from "IncentivizedAccountLinkConfirmationPromoSheet" /* 20112 */;
import noop from "module_19" /* 19 */;

require = fn;
const HelpdeskArticles = fn(1071).HelpdeskArticles;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/application_account_linking/native/IncentivizedAccountLinkConfirmationBottomSheet.tsx");

export default function IncentivizedAccountLinkConfirmationBottomSheet(orbCount) {
  let obj = { title: null, description: null, actions: null };
  const intl = util.intl;
  obj.title = intl.formatToPlainString(_modDef3931.g56Cg0, { orbCount: orbCount.orbCount });
  const intl2 = util.intl;
  obj.description = intl2.string(_modDef3931["Mh/Ooc"]);
  let obj2 = { text: null, icon: null, iconPosition: "end", size: "lg", onPress: null };
  const intl3 = util.intl;
  obj2.text = intl3.string(util.t.aRIFWD);
  obj2.icon = jsx(WindowLaunchIcon.WindowLaunchIcon, { size: "sm", color: nativeDefault.colors.WHITE });
  obj2.onPress = function handleTakeAction() {
    ActionSheetActionCreatorsDefault.hideActionSheet();
    const obj2 = LinkingDefault;
    obj2.openURL(HelpdeskUtilsDefault.getArticleURL(constants.IN_GAME_FEATURES));
  };
  obj.actions = jsx(components_Button_Button.Button, { text: null, icon: null, iconPosition: "end", size: "lg", onPress: null });
  return <tmp title={null} description={null} actions={null} />;
};