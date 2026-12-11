// discord_app/modules/user_settings/profiles/native/UserProfileEditingFloatingNavBar.tsx
import showUserProfileActionSheetDefault from "../../../user_profile/native/showUserProfileActionSheet.tsx";
import BaseIconImage from "../../../../design/components/Icon/native/BaseIconImage.tsx";
import UserProfileAnalyticsUtils from "../../../user_profile/UserProfileAnalyticsUtils.tsx";
import _modDef10071 from "../../../../../_runtime/metro/10071__.js";
import UserProfileEditorV2Route from "profile_editor_v2/UserProfileEditorV2Route.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
function NitroWheelGradientIcon(size) {
  return timestampProducer(BaseIconImage.BaseIconImage, { source: _modDef10071, size: size.size });
}
const Constants = fn(8785);
({ TrackUserProfileEditActions: closure_4, UserProfileSections: hasOwnProperty } = Constants);
const jsxProd = fn(21);
({ jsx: closure_6, jsxs: metroImportDefault } = jsxProd);
const size = fn(2);
let result = size.fileFinishedImporting("modules/user_settings/profiles/native/UserProfileEditingFloatingNavBar.tsx");

export default function UserProfileEditingFloatingNavBar(currentUser) {
  currentUser = currentUser.currentUser;
  let analyticsLocations;
  let context;
  analyticsLocations = analyticsLocations(context[5])().analyticsLocations;
  context = currentUser(context[6]).useUserProfileAnalyticsContext().context;
  let obj = currentUser(context[6]);
  const userProfileEditorV2Route = currentUser(context[7]).useUserProfileEditorV2Route();
  const route = userProfileEditorV2Route.route;
  const navigate = userProfileEditorV2Route.navigate;
  const navModel = userProfileEditorV2Route.navModel;
  const actions = navModel.actions;
  const actions2 = navModel.actions;
  const hasItem = actions.includes("preview");
  items = [navigate];
  const hasItem1 = actions2.includes("tryNitro");
  const items1 = [navigate, route];
  const callback = route.useCallback(() => navigate({ section: "styles" }), items);
  const items2 = [analyticsLocations, context, currentUser.id, route];
  const callback1 = route.useCallback(() => {
    let tmp2 = route;
    if ("content" !== route.section) {
      const obj = { section: "content", tab: constants2.MAIN };
      tmp2 = obj;
    }
    return navigate(tmp2);
  }, items1);
  const callback2 = route.useCallback(() => {
    const obj2 = {};
    const merged = Object.assign(context);
    obj2.userId = currentUser.id;
    obj2.analyticsLocations = analyticsLocations;
    obj2.action = constants.PRESS_PREVIEW_PROFILE;
    const result = UserProfileAnalyticsUtils.trackUserProfileEditAction(obj2);
    const obj3 = {};
    const merged1 = Object.assign(context);
    obj3.userId = currentUser.id;
    obj3.isPreviewingChanges = true;
    obj3.sourceAnalyticsLocations = analyticsLocations;
    const tmp3 = showUserProfileActionSheetDefault;
    obj3.initialSection = UserProfileEditorV2Route.getProfileSectionForRoute(route);
    tmp3(obj3);
  }, items2);
  const callback3 = route.useCallback(() => currentUser(context[11]).openPremiumTryItOutModal(), []);
  let obj3 = { onHeightChange: currentUser.onHeightChange, children: null };
  let tmp11Result = null;
  let obj2 = currentUser(context[7]);
  const tmp4 = navModel.sections.length > 0;
  if (tmp4) {
    const obj4 = { children: null };
    const obj5 = { IconComponent: tmp2(tmp[13]).PaintbrushThickIcon, label: null, selected: null, onPress: null };
    const intl = tmp2(tmp[14]).intl;
    obj5.label = intl.string(tmp2(tmp[14]).t.PMozzN);
    obj5.selected = "styles" === route.section;
    obj5.onPress = callback;
    const items3 = [closure_6(tmp2(tmp[12]).FloatingNavBarTabButton, obj5)];
    const obj6 = { IconComponent: tmp2(tmp[15]).GridVerticalIcon, label: null, selected: null, onPress: null };
    const intl2 = tmp2(tmp[14]).intl;
    obj6.label = intl2.string(tmp2(tmp[14]).t.b0ZhjS);
    obj6.selected = "content" === route.section;
    obj6.onPress = callback1;
    items3[1] = closure_6(tmp2(tmp[12]).FloatingNavBarTabButton, obj6);
    obj4.children = items3;
    tmp11Result = closure_7(tmp2(tmp[12]).FloatingNavBarTabList, obj4);
  }
  const items4 = [tmp11Result, ,];
  let tmp15 = null;
  if (hasItem) {
    const obj7 = { IconComponent: tmp2(tmp[16]).EyeIcon, label: null, onPress: null };
    const intl3 = tmp2(tmp[14]).intl;
    obj7.label = intl3.string(tmp2(tmp[14]).t.w4582O);
    obj7.onPress = callback2;
    tmp15 = closure_6(tmp2(tmp[12]).FloatingNavBarButton, obj7);
  }
  items4[1] = tmp15;
  let tmp17 = null;
  if (hasItem1) {
    const obj8 = { IconComponent: NitroWheelGradientIcon, label: null, onPress: null };
    const intl4 = tmp2(tmp[14]).intl;
    obj8.label = intl4.string(tmp2(tmp[14]).t["5IJNK3"]);
    obj8.onPress = callback3;
    tmp17 = closure_6(tmp2(tmp[12]).FloatingNavBarButton, obj8);
  }
  items4[2] = tmp17;
  obj3.children = items4;
  return closure_7(analyticsLocations(context[12]), obj3);
}
