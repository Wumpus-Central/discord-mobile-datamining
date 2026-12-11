// discord_app/modules/user_settings/profiles/native/profile_editor_v2/UserProfileEditorV2RouteContext.tsx
import ContextUtilsDefault from "../../../../../utils/ContextUtils.tsx";
import UserProfileEditorV2Route from "UserProfileEditorV2Route.tsx";
import _slicedToArray from "../../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../../_runtime/metro/00019__.js";
import ProfileCustomizationNavigationStore from "../../../../profile_customization/ProfileCustomizationNavigationStore.tsx";

const require = globalThis.__r;

require = fn;
let closure_6 = fn(1081).ProfileCustomizationSubsection;
const UserProfileSections = fn(8785).UserProfileSections;
const jsx = fn(21).jsx;
[closure_9, tmp4] = ContextUtilsDefault();
const size = fn(2);
let result = size.fileFinishedImporting(
  "modules/user_settings/profiles/native/profile_editor_v2/UserProfileEditorV2RouteContext.tsx",
);

export const useUserProfileEditorV2Route = tmp4;
export function UserProfileEditorV2RouteProvider(children) {
  ({ currentUser, defaultSection: require } = children);
  let isMobileWidgetEditingEnabled;
  let memo;
  ProfileCustomizationNavigationStore = undefined;
  let result1;
  let memo1;
  let route;
  redux = undefined;
  const tmp = ProfileCustomizationNavigationStore.useField("subsection") === result1.GUILD;
  importDefault = tmp;
  isMobileWidgetEditingEnabled = require("MobileWidgetEditingExperiment").useIsMobileWidgetEditingEnabled(
    "ProfileCustomizationSettingScreenV2",
  );
  let obj = require("MobileWidgetEditingExperiment");
  const params = require("useSettingNavigationRoute").useSettingNavigationRoute().params;
  let initialTab;
  if (params != null) {
    initialTab = params.initialTab;
  }
  items = [tmp, isMobileWidgetEditingEnabled];
  memo = memo.useMemo(
    () =>
      UserProfileEditorV2Route.getAvailableContentTabs({
        isGuildProfile,
        isWidgetEditingEnabled: isMobileWidgetEditingEnabled,
      }),
    items,
  );
  let obj2 = require("useSettingNavigationRoute");
  const obj3 = memo;
  const result = require("PremiumUtils").canUsePremiumGuildMemberProfile(currentUser);
  ProfileCustomizationNavigationStore = result;
  const obj5 = require("PremiumUtils");
  result1 = require("PremiumUtils").canUsePremiumProfileCustomization(currentUser);
  const items1 = [tmp, result, result1];
  memo1 = memo.useMemo(
    () =>
      UserProfileEditorV2Route.getUserProfileEditorNavModel({
        isGuildProfile,
        canUseGuildStyles,
        canUsePremiumProfileCustomization: result1,
      }),
    items1,
  );
  const tmp8 = initialTab(
    memo.useState(() => {
      if (null != initialTab) {
        const obj2 = { section: "content", tab: tmp };
        let obj = obj2;
      } else if ("styles" === require) {
        obj = { section: "styles" };
      } else {
        obj = { section: "content", tab: UserProfileSections.MAIN };
      }
      return obj;
    }),
    2,
  );
  route = tmp8[0];
  redux = tmp10;
  if ("styles" === route.section) {
    const sections = memo1.sections;
    let hasItem = sections.includes("styles");
  } else {
    hasItem = memo.includes(route.tab);
  }
  if (!hasItem) {
    const obj4 = { section: "content", tab: memo1.MAIN };
    tmp10(obj4);
  }
  const items2 = [route, memo, memo1];
  const obj6 = require("PremiumUtils");
  return route(redux.Provider, {
    value: obj3.useMemo(() => ({ route, availableTabs: memo, navModel: memo1, navigate }), items2),
    children: children.children,
  });
}
