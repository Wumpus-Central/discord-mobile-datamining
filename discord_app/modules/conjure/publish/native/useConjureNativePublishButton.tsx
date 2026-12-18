// discord_app/modules/conjure/publish/native/useConjureNativePublishButton.tsx
import ToastActionCreatorsDefault from "../../../toast/native/ToastActionCreators.tsx";
import ConjurePublishBlockedSheetDefault from "ConjurePublishBlockedSheet.tsx";
import ConjureSafetyHoldSheetDefault from "ConjureSafetyHoldSheet.tsx";
import ConjurePublishDestinationSheetDefault from "ConjurePublishDestinationSheet.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";
import ConjureProjectStore from "../../projects/ConjureProjectStore.tsx";

const require = globalThis.__r;

const require = fn;
const CONJURE_NATIVE_PUBLISH_PLATFORM = {
  showPublishBlocked: ConjurePublishBlockedSheetDefault,
  showSafetyHold: ConjureSafetyHoldSheetDefault,
  promptPublishDestination: ConjurePublishDestinationSheetDefault,
  showError(text) {
    return ToastActionCreatorsDefault.open("CONJURE_PUBLISH_FAILED", { text, variant: "critical" });
  },
  showConfirmation(intl) {
    return ToastActionCreatorsDefault.open("CONJURE_PUBLISH_SUCCEEDED", { text: intl, variant: "success" });
  },
};
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/publish/native/useConjureNativePublishButton.tsx");

export default function useConjureNativePublishButton(arg0, arg1) {
  _require = arg0;
  importDefault = arg1;
  navigation = require("useNavigation").useNavigation();
  items = [navigation, arg0, arg1];
  const memo = noop.useMemo(() => {
    const obj = {};
    const merged = Object.assign(obj);
    obj.openAddToServer = function openAddToServer(entryPoint) {
      return navigation.navigate(projectId(navigation[7]).ConjureScreenScenes.ADD_TO_SERVER, {
        projectId,
        guildId,
        entryPoint,
      });
    };
    return obj;
  }, items);
  let obj = require("useNavigation");
  const tmp = navigation;
  const items1 = [ConjureProjectStore];
  const items2 = [arg0];
  const stateFromStoresObject = require("initialize").useStateFromStoresObject(
    items1,
    () => {
      const obj = {
        integrationStatusChecked: null != ConjureProjectStore.getIntegrationStatus(closure_0),
        previewAppId: null,
      };
      const project = ConjureProjectStore.getProject(closure_0);
      let prop;
      if (project != null) {
        prop = project.preview_application_id;
      }
      if (prop == null) {
        prop = null;
      }
      obj.previewAppId = prop;
      return obj;
    },
    items2,
  );
  ({ integrationStatusChecked, previewAppId } = stateFromStoresObject);
  const obj2 = require("initialize");
  let isLoading = !integrationStatusChecked;
  const obj3 = require("ApplicationActionCreators");
  if (integrationStatusChecked) {
    isLoading = obj3.useApplication(previewAppId).isLoading;
  }
  return require("useConjurePublishButton")(arg0, arg1, isLoading, memo);
}
export { CONJURE_NATIVE_PUBLISH_PLATFORM };
