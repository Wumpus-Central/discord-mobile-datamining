// === Module 16335: UserProfileEditorV2RouteContext ===

// Module 16335 (UserProfileEditorV2RouteContext)
import ContextUtilsDefault from "ContextUtils" /* 6007 */;
import UserProfileEditorV2Route from "UserProfileEditorV2Route" /* 16336 */;
import _slicedToArray from "module_32" /* 32 */;
import noop from "module_19" /* 19 */;
import ProfileCustomizationNavigationStore from "ProfileCustomizationNavigationStore" /* 10283 */;

require = fn;
let closure_5 = fn(1081).ProfileCustomizationSubsection;
let UserProfileSections = fn(8741).UserProfileSections;
const jsx = fn(21).jsx;
[closure_8, tmp4] = ContextUtilsDefault();
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_settings/profiles/native/profile_editor_v2/UserProfileEditorV2RouteContext.tsx");

export const useUserProfileEditorV2Route = tmp4;
export function UserProfileEditorV2RouteProvider(children) {
  const defaultSection = children.defaultSection;
  let memo;
  let route;
  UserProfileSections = undefined;
  const tmp = memo.useField("subsection") === route.GUILD;
  dependencyMap = tmp;
  const isMobileWidgetEditingEnabled = defaultSection(14808).useIsMobileWidgetEditingEnabled("ProfileCustomizationSettingScreenV2");
  let obj = defaultSection(14808);
  const params = defaultSection(7331).useSettingNavigationRoute().params;
  let initialTab;
  if (params != null) {
    initialTab = params.initialTab;
  }
  items = [tmp, isMobileWidgetEditingEnabled];
  memo = initialTab.useMemo(() => UserProfileEditorV2Route.getAvailableContentTabs({ isGuildProfile, isWidgetEditingEnabled: isMobileWidgetEditingEnabled }), items);
  const tmp4 = isMobileWidgetEditingEnabled(initialTab.useState(() => {
    if (null != initialTab) {
      const obj2 = { section: "content", tab: tmp };
      let obj = obj2;
    } else if ("styles" === defaultSection) {
      obj = { section: "styles" };
    } else {
      obj = { section: "content", tab: UserProfileSections.MAIN };
    }
    return obj;
  }), 2);
  route = tmp4[0];
  UserProfileSections = tmp6;
  let obj2 = defaultSection(7331);
  const obj3 = initialTab;
  if (!tmp7) {
    const obj4 = { section: "content", tab: UserProfileSections.MAIN };
    tmp6(obj4);
  }
  const items1 = [route, memo];
  tmp7 = "content" !== route.section || memo.includes(route.tab);
  return <redux.Provider value={obj3.useMemo(() => ({ route, availableTabs: memo, navigate }), items1)}>{children.children}</redux.Provider>;
}