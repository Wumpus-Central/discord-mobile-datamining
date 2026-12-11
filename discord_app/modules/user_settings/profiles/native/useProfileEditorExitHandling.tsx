// discord_app/modules/user_settings/profiles/native/useProfileEditorExitHandling.tsx
import UserSettingsAccountActionCreators from "../../../../actions/UserSettingsAccountActionCreators.tsx";
import maybeShowUnsavedChangesAlertDefault from "maybeShowUnsavedChangesAlert.tsx";
import WidgetActionCreatorsDefault from "../../../user_profile/WidgetActionCreators.tsx";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import ProfileCustomizationNavigationStore from "../../../profile_customization/ProfileCustomizationNavigationStore.tsx";

require = fn;
function discardPendingChanges() {
  UserSettingsAccountActionCreators.resetAllPending();
  WidgetActionCreatorsDefault.clearPendingWidgets();
}
const RootNavigatorScreen = fn(10424).RootNavigatorScreen;
const size = fn(2);
let result = size.fileFinishedImporting("modules/user_settings/profiles/native/useProfileEditorExitHandling.tsx");

export default function useProfileEditorExitHandling(hasUnsavedChanges) {
  hasUnsavedChanges = hasUnsavedChanges.hasUnsavedChanges;
  ({ isSubmitting, shouldBlockExit } = hasUnsavedChanges);
  const getReturnSection = hasUnsavedChanges.getReturnSection;
  let first;
  let onSave;
  const nativeStackNavigation = hasUnsavedChanges(getReturnSection[9]).useNativeStackNavigation();
  const tmp2 = nativeStackNavigation(first.useState(false), 2);
  first = tmp2[0];
  closure_6 = tmp2[1];
  const effect = first.useEffect(
    () => () => {
      const result = hasUnsavedChanges(7350).resetAndCloseUserProfileForm();
      closure_1_6.resetState();
      const obj = hasUnsavedChanges(7350);
      shouldBlockExit(14965).clearPendingWidgets();
    },
    [],
  );
  items = [onSave, getReturnSection];
  onSave = first.useCallback(
    onSave(function* () {
      closure_0 = tmp2;
      closure_128_0 = getReturnSection();
      yield onSave();
      closure_128_1 = value;
      let tmp8 = true === closure_128_1;
      if (tmp8) {
        tmp8 = null != closure_128_0;
      }
      if (tmp8) {
        (function selectYouScreenTab(initialTab) {
          const rootNavigationRef = closure_1_0(dependencyMap[7]).getRootNavigationRef();
          if (null != rootNavigationRef) {
            if (rootNavigationRef.isReady()) {
              const routes = rootNavigationRef.getRootState().routes;
              const found = routes.find((name) => name.name === constants.YOU);
              if (null != found) {
                const obj2 = {};
                const CommonActions = closure_1_0(dependencyMap[8]).CommonActions;
                const obj3 = { initialTab };
                const merged = Object.assign(CommonActions.setParams(obj3));
                obj2.source = found.key;
                rootNavigationRef.dispatch(obj2);
              }
            }
          }
          const obj = closure_1_0(dependencyMap[7]);
        })(closure_128_0);
      }
      return closure_128_1;
    }),
    items,
  );
  const items1 = [onSave];
  const items2 = [hasUnsavedChanges, onSave];
  const saveAndClose = first.useCallback(
    onSave(function* () {
      closure_1 = tmp5;
      closure_0 = tmp2;
      yield callback();
      closure_128_0 = value;
      if (false !== closure_128_0) {
        closure_129_6(true);
      }
      return closure_128_0;
    }),
    items1,
  );
  const guardUnsavedChanges = first.useCallback((onContinue) => {
    maybeShowUnsavedChangesAlertDefault({ hasUnsavedChanges, onReset: discardPendingChanges, onContinue, onSave });
  }, items2);
  let obj = hasUnsavedChanges(getReturnSection[9]);
  let obj2 = first;
  if (hasUnsavedChanges) {
    let tmp8 = !isSubmitting;
    if (isSubmitting) {
      tmp8 = shouldBlockExit;
    }
    hasUnsavedChanges = tmp8;
  }
  if (hasUnsavedChanges) {
    hasUnsavedChanges = !first;
  }
  const preventRemove = hasUnsavedChanges(getReturnSection[8]).usePreventRemove(hasUnsavedChanges, (data) => {
    const action = data.data.action;
    if (!shouldBlockExit) {
      const obj = {
        hasUnsavedChanges: action,
        onReset,
        onContinue() {
          return nativeStackNavigation.dispatch(action);
        },
        onSave,
      };
      shouldBlockExit(getReturnSection[10])(obj);
    }
  });
  const items3 = [first, nativeStackNavigation];
  const effect1 = obj2.useEffect(() => {
    if (first) {
      nativeStackNavigation.goBack();
    }
  }, items3);
  return { saveAndClose, guardUnsavedChanges };
}
