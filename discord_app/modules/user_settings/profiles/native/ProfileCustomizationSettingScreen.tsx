// discord_app/modules/user_settings/profiles/native/ProfileCustomizationSettingScreen.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import AppAnalyticsUtilsDefault from "../../../app_analytics/AppAnalyticsUtils.tsx";
import GuildIdentityActionCreators from "../../../guild_identity/GuildIdentityActionCreators.tsx";
import UserSettingsEditUserProfileDefault from "UserSettingsEditUserProfile.tsx";
import UserSettingsEditGuildProfileDefault from "UserSettingsEditGuildProfile.tsx";
import _objectWithoutProperties from "../../../../../_runtime/metro/00109__objectWithoutProperties.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import ProfileCustomizationNavigationStore from "../../../profile_customization/ProfileCustomizationNavigationStore.tsx";
import UserProfileSettingsStore from "../../../user_profile/UserProfileSettingsStore.tsx";
import WidgetStore from "../../../user_profile/WidgetStore.tsx";

const require = globalThis.__r;

require = fn;
function getReturnSection() {
  state = ProfileCustomizationNavigationStore.getState();
  let WIDGETS;
  if (state.subsection === ProfileCustomizationSubsection.USER_PROFILE) {
    if (tmp2 === UserProfileSections.WIDGETS) {
      if (WidgetStore.hasUnsavedChanges()) {
        WIDGETS = tmp4.WIDGETS;
      }
    }
  }
  return WIDGETS;
}
let closure_3 = ["handleSubmit"];
let closure_4 = ["guild", "handleSubmit"];
const View = fn(17).View;
const ProfileCustomizationSubsection = fn(1081).ProfileCustomizationSubsection;
const Constants = fn(1071);
({ AnalyticEvents: closure_12, AnalyticsSections: map1 } = Constants);
const UserProfileSections = fn(8714).UserProfileSections;
const jsxProd = fn(21);
({ jsx: closure_15, Fragment: closure_16, jsxs: closure_17 } = jsxProd);
const createStyles = fn(5186);
let obj = {
  container: { height: "100%" },
  controls: { paddingTop: 4 },
  page: { flex: 1 },
  profileSelector: { backgroundColor: nativeDefault.colors.MOBILE_ACTIONSHEET_BACKGROUND },
};
let closure_18 = createStyles.createStyles(obj);
let items = [
  {
    renderLabel() {
      const intl = util.intl;
      return intl.string(util.t["2p07FR"]);
    },
    id: "edit-user-profile",
    renderPage(arg0) {
      ({ autoFocusElement, initialTab } = arg0);
      return colors(UserSettingsEditUserProfileDefault, { autoFocusElement, initialTab });
    },
    subSection: ProfileCustomizationSubsection.USER_PROFILE,
  },
  {
    renderLabel() {
      const intl = util.intl;
      return intl.string(util.t.kPHroX);
    },
    id: "edit-user-profiles-guilds",
    renderPage() {
      return colors(UserSettingsEditGuildProfileDefault, {});
    },
    subSection: ProfileCustomizationSubsection.GUILD,
  },
];
let obj3 = { backgroundColor: nativeDefault.colors.MOBILE_ACTIONSHEET_BACKGROUND };
let obj4 = {
  renderLabel() {
    const intl = util.intl;
    return intl.string(util.t["2p07FR"]);
  },
  id: "edit-user-profile",
  renderPage(arg0) {
    ({ autoFocusElement, initialTab } = arg0);
    return colors(UserSettingsEditUserProfileDefault, { autoFocusElement, initialTab });
  },
  subSection: ProfileCustomizationSubsection.USER_PROFILE,
};
const size = fn(2);
const result = size.fileFinishedImporting(
  "modules/user_settings/profiles/native/ProfileCustomizationSettingScreen.tsx",
);

export default noop.memo(function ProfileCustomizationSettingScreen() {
  let tmp = handleSubmit;
  let obj = handleSubmit2;
  handleSubmit(handleSubmit2[15])();
  const tmp3 = closure_18();
  const isMobileWidgetEditingEnabled = require("MobileWidgetEditingExperiment").useIsMobileWidgetEditingEnabled(
    "ProfileCustomizationSettingScreen",
  );
  let obj2 = require("MobileWidgetEditingExperiment");
  const token = require("useToken").useToken(handleSubmit(handleSubmit2[11]).colors.MOBILE_ACTIONSHEET_BACKGROUND);
  const obj3 = require("useToken");
  const tmp7 = handleSubmit(handleSubmit2[19])();
  const width = tmp7.width;
  let num = 0;
  ({ ref, onLayout } = tmp7);
  if (undefined !== width) {
    num = width;
  }
  const obj4 = require("native");
  ({ hasSwitchedProfile, hasGuilds, handleSelectMainProfile, handleSelectGuild } = tmp(obj[20])());
  const tmp8 = tmp(obj[20])();
  const settingNavigationRoute = require("useSettingNavigationRoute").useSettingNavigationRoute();
  const params = settingNavigationRoute.params;
  let autoFocusElement;
  if (params != null) {
    autoFocusElement = params.autoFocusElement;
  }
  const params2 = settingNavigationRoute.params;
  let initialTab;
  if (params2 != null) {
    initialTab = params2.initialTab;
  }
  const field = ProfileCustomizationNavigationStore.useField("subsection");
  _require = { autoFocusElement, initialTab };
  const mapped = items.map((renderLabel) => {
    ({ id, renderPage } = renderLabel);
    return { label: renderLabel.renderLabel(), id, page: renderPage(closure_0) };
  });
  const tmp4Result = require("useSettingNavigationRoute");
  const obj5 = { items: mapped, pageWidth: num, defaultIndex: null, onPageChange: null, onPageChangeStart: null };
  let num2 = 0;
  if (field === ProfileCustomizationSubsection.GUILD) {
    num2 = 1;
  }
  obj5.defaultIndex = num2;
  obj5.onPageChange = function onPageChange(arg0) {
    let first = dependencyMap[arg0];
    if (first == null) {
      first = 109;
    }
    state.setState({ subsection: first.subSection });
  };
  obj5.onPageChangeStart = function onPageChangeStart(arg0, arg1) {
    return guardUnsavedChanges(arg1);
  };
  const segmentedControlState = require("SegmentedControlState").useSegmentedControlState(obj5);
  const tmp16 = tmp(obj[23])();
  handleSubmit = tmp16.handleSubmit;
  const tmp17 = _objectWithoutProperties(tmp16, guardUnsavedChanges);
  const tmp18 = tmp(obj[24])();
  ({ guild, handleSubmit: handleSubmit2 } = tmp18);
  const tmp4Result3 = require("SegmentedControlState");
  const tmp19 = _objectWithoutProperties(tmp18, id);
  items = [UserProfileSettingsStore, WidgetStore];
  const stateFromStoresObject = require("initialize").useStateFromStoresObject(items, () => {
    let hasUnsavedChangesResult = WidgetStore.hasUnsavedChanges();
    let showNoticeResult = hasUnsavedChangesResult;
    if (!hasUnsavedChangesResult) {
      showNoticeResult = UserProfileSettingsStore.showNotice();
    }
    const obj2 = { hasUnsavedChanges: showNoticeResult, hasInvalidWidgetChanges: null };
    if (hasUnsavedChangesResult) {
      hasUnsavedChangesResult = !WidgetStore.canSaveChanges();
    }
    obj2.hasInvalidWidgetChanges = hasUnsavedChangesResult;
    return obj2;
  });
  const hasUnsavedChanges = stateFromStoresObject.hasUnsavedChanges;
  let isSubmitting = tmp17.isSubmitting;
  if (!isSubmitting) {
    isSubmitting = tmp19.isSubmitting;
  }
  const items1 = [field, handleSubmit, handleSubmit2];
  const callback = noop.useCallback(() => {
    if (closure_0 === ProfileCustomizationSubsection.GUILD) {
      let tmp2 = handleSubmit2();
    } else {
      tmp2 = handleSubmit();
    }
    return tmp2;
  }, items1);
  const tmp22 = tmp(obj[26])({
    hasUnsavedChanges,
    isSubmitting,
    shouldBlockExit: tmp17.isWaitingForHexagonCampaignEnrollment,
    getReturnSection,
    onSave: callback,
  });
  guardUnsavedChanges = tmp22.guardUnsavedChanges;
  const items2 = [field];
  const effect = noop.useEffect(() => {
    AppAnalyticsUtilsDefault.trackWithMetadata(constants.SETTINGS_PANE_VIEWED, {
      settings_type: "user",
      subsection,
      destination_pane: constants2.SETTINGS_CUSTOMIZE_PROFILE,
    });
  }, items2);
  id = undefined;
  if (guild != null) {
    id = guild.id;
  }
  const items3 = [id];
  const effect1 = noop.useEffect(() => {
    if (null != id) {
      const guildIdentitySettings = GuildIdentityActionCreators.initGuildIdentitySettings(tmp);
    }
  }, items3);
  const obj7 = {
    onSave: tmp22.saveAndClose,
    saveButtonDisabled: null,
    isSubmitting: null,
    showTitleAndBackButton: null,
    backgroundColor: null,
  };
  let hasInvalidWidgetChanges = !hasUnsavedChanges;
  const obj6 = {
    hasUnsavedChanges,
    isSubmitting,
    shouldBlockExit: tmp17.isWaitingForHexagonCampaignEnrollment,
    getReturnSection,
    onSave: callback,
  };
  const tmp4Result4 = require("initialize");
  if (hasUnsavedChanges) {
    hasInvalidWidgetChanges = stateFromStoresObject.hasInvalidWidgetChanges;
  }
  obj7.saveButtonDisabled = hasInvalidWidgetChanges;
  obj7.isSubmitting = isSubmitting;
  obj7.showTitleAndBackButton = isMobileWidgetEditingEnabled;
  obj7.backgroundColor = token;
  tmp(obj[29])(obj7);
  let tmp30Result = null;
  if (hasGuilds) {
    const obj8 = { theme: obj4.useThemeContext().theme, children: null };
    const obj10 = { style: tmp3.profileSelector, children: null };
    let tmp33 = null;
    if (tmp27) {
      tmp33 = guild;
    }
    const obj11 = { children: null };
    const obj12 = {
      guild: tmp33,
      onBeforeOpen: guardUnsavedChanges,
      onSelectMainProfile: handleSelectMainProfile,
      onSelectGuild: handleSelectGuild,
    };
    obj10.children = closure_15(tmp(obj[31]), obj12);
    obj11.children = closure_15(View, obj10);
    obj8.children = closure_15(tmp4(obj[30]).DisableCustomTheme, obj11);
    tmp30Result = closure_15(tmp4(obj[18]).ThemeContextProvider, obj8);
    const tmpResult3 = tmp(obj[31]);
  }
  const obj13 = { style: tmp3.container, ref, onLayout, children: null };
  const obj14 = { style: null, children: null };
  if (isMobileWidgetEditingEnabled) {
    obj14.style = tmp3.page;
    if (tmp27) {
      tmp = tmp(obj[14]);
      obj = { header: tmp30Result, showGuildSelector: false };
      let tmp34Result = closure_15(tmp, obj);
    } else {
      const obj15 = { header: tmp30Result, autoFocusElement: null, initialTab: null };
      let tmp39;
      if (!hasSwitchedProfile) {
        tmp39 = autoFocusElement;
      }
      obj15.autoFocusElement = tmp39;
      let tmp40;
      if (!hasSwitchedProfile) {
        tmp40 = initialTab;
      }
      obj15.initialTab = tmp40;
      tmp34Result = closure_15(tmp(obj[13]), obj15);
      const tmpResult4 = tmp(obj[13]);
    }
    obj14.children = tmp34Result;
    closure_15(View, obj14);
  } else {
    const obj16 = { children: null };
    obj14.style = tmp3.controls;
    const obj17 = { state: segmentedControlState };
    obj14.children = closure_15(tmp4(obj[32]).Tabs, obj17);
    const items4 = [closure_15(View, obj14)];
    const obj18 = { state: segmentedControlState };
    items4[1] = closure_15(tmp4(obj[33]).SegmentedControlPages, obj18);
    obj16.children = items4;
    obj13.children = closure_17(closure_16, obj16);
    return closure_15(View, obj13);
  }
  const tmpResult = tmp(obj[29]);
});
