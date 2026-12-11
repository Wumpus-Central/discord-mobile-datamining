// discord_app/modules/user_settings/defs/native/CreateBugReportSetting.tsx
import initialize from "../../../../../discord_common/js/packages/flux/index.tsx";
import util from "../../../../intl/index.native.tsx";
import DeveloperOptionsActionCreators from "../../../../actions/DeveloperOptionsActionCreators.tsx";
import BugReportManagerDefault from "../../../bug_reporter/native/BugReportManager.tsx";
import DeveloperOptionsStore from "../../../../stores/DeveloperOptionsStore.tsx";

require = fn;
const SettingBuilders = fn(11856);
const toggle = SettingBuilders.createToggle({
  useTitle() {
    const intl = util.intl;
    return intl.string(util.t.aIkGJD);
  },
  parent: null,
  IconComponent: fn(17698).WrenchIcon,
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
  usePredicate: fn(17903).useBugReporterExperimentSettingPredicate,
});
const size = fn(2);
let result = size.fileFinishedImporting("modules/user_settings/defs/native/CreateBugReportSetting.tsx");

export default toggle;
