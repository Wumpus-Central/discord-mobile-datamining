// === Module 17871: CreateBugReportSetting ===

// Module 17871 (CreateBugReportSetting)
import initialize from "initialize" /* 504 */;
import util from "util" /* 1113 */;
import DeveloperOptionsActionCreators from "DeveloperOptionsActionCreators" /* 1364 */;
import BugReportManagerDefault from "BugReportManager" /* 10984 */;
import DeveloperOptionsStore from "DeveloperOptionsStore" /* 1363 */;

require = fn;
const SettingBuilders = fn(11818);
const toggle = SettingBuilders.createToggle({
  useTitle() {
    const intl = util.intl;
    return intl.string(util.t.aIkGJD);
  },
  parent: null,
  IconComponent: fn(17653).WrenchIcon,
  onValueChange: function handleCreateBugReportSettingToggle(arg0) {
    const setDeveloperOptionSettings = DeveloperOptionsActionCreators.setDeveloperOptionSettings;
    if (arg0) {
      const result = setDeveloperOptionSettings({ bugReporterEnabled: true });
      BugReportManagerDefault.initialize();
    } else {
      const result1 = setDeveloperOptionSettings({ bugReporterEnabled: false });
      BugReportManagerDefault.terminate(true);
    }
  },
  useValue: function useCreateBugReportSettingToggleValue() {
    items = [DeveloperOptionsStore];
    return initialize.useStateFromStores(items, () => isBugReporterEnabled.isBugReporterEnabled);
  },
  useDescription: function useCreateBugReportSettingDescription() {
    let stringResult;
    if (!obj.isIOS()) {
      const intl = util.intl;
      stringResult = intl.string(util.t.L1HVy6);
    }
    return stringResult;
  },
  usePredicate: fn(17858).useBugReporterExperimentSettingPredicate
});
const size = fn(2);
let result = size.fileFinishedImporting("modules/user_settings/defs/native/CreateBugReportSetting.tsx");

export default toggle;