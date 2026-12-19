// === Module 18045: AcknowledgementsSetting ===

// Module 18045 (AcknowledgementsSetting)
import Constants from "Constants" /* 1071 */;
import util from "util" /* 1114 */;
import LinkingDefault from "Linking" /* 6015 */;
import CircleInformationIcon from "CircleInformationIcon" /* 6040 */;
import SettingBuilders from "SettingBuilders" /* 12146 */;
import size from "module_2" /* 2 */;

const MarketingURLs = Constants.MarketingURLs;
const pressable = SettingBuilders.createPressable({
  useTitle() {
    const intl = util.intl;
    return intl.string(util.t["0nUKy3"]);
  },
  parent: null,
  IconComponent: CircleInformationIcon.CircleInformationIcon,
  onPress: function handleAcknowledgementsSettingPress() {
    LinkingDefault.openURL(MarketingURLs.ACKNOWLEDGEMENTS);
  },
  withArrow: true
});
const result = size.fileFinishedImporting("modules/user_settings/defs/native/AcknowledgementsSetting.tsx");

export default pressable;