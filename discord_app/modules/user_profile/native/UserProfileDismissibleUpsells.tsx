// discord_app/modules/user_profile/native/UserProfileDismissibleUpsells.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import Link from "../../../../_runtime/01506_Link.js";
import dismissible_content from "../../../../discord_common/js/packages/protos/discord_protos/discord_users/v1/dismissible_content.tsx";
import UserProfilePrivacyNoticeDefault from "UserProfilePrivacyNotice.tsx";
import noop from "../../../../_runtime/metro/00019__.js";
import DismissibleContentFrameworkStore from "../../dismissible_content/DismissibleContentFrameworkStore.tsx";
import ApexExperimentStore from "../../experiments/apex/ApexExperimentStore.tsx";
import AuthenticationStore from "../../../stores/AuthenticationStore.tsx";
import UserStore from "../../../stores/UserStore.tsx";

require = fn;
function DismissOnBlur(dismissIfNeeded) {
  dismissIfNeeded = dismissIfNeeded.dismissIfNeeded;
  const navigation = Link.useNavigation();
  items = [dismissIfNeeded, navigation];
  const focusEffect = Link.useFocusEffect(
    noop.useCallback(
      () => () => {
        if (!focused.isFocused()) {
          dismissIfNeeded();
        }
      },
      items,
    ),
  );
  return null;
}
function DismissAfterFirstView(markAsDismissed) {
  markAsDismissed = markAsDismissed.markAsDismissed;
  const didDismissRef = markAsDismissed.didDismissRef;
  const shouldAutoDismissRef = markAsDismissed.shouldAutoDismissRef;
  noop = undefined;
  noop = noop.useRef(markAsDismissed);
  noop.useRef(0);
  items = [markAsDismissed];
  const effect = noop.useEffect(() => {
    closure_3.current = markAsDismissed;
  }, items);
  const items1 = [didDismissRef, shouldAutoDismissRef];
  const dismissIfNeeded = noop.useCallback(() => {
    let current = shouldAutoDismissRef.current;
    if (current) {
      current = !didDismissRef.current;
    }
    if (current) {
      const lastDismissed = DismissibleContentFrameworkStore.lastDismissed;
      let content;
      if (lastDismissed != null) {
        content = lastDismissed.content;
      }
      current = content !== dismissible_content.DismissibleContent.USER_PROFILE_PREMIUM_AND_SHOP_ENTRY_POINTS;
    }
    if (current) {
      didDismissRef.current = true;
      ref.current(ContentDismissActionType.AUTO_DISMISS, true);
    }
  }, items1);
  const items2 = [dismissIfNeeded];
  const callback1 = noop.useCallback((arg0) => {
    if (ref2.current === arg0) {
      callback();
    }
  }, items2);
  const items3 = [callback1];
  const effect1 = noop.useEffect(() => {
    const sum = ref2.current + 1;
    ref2.current = sum;
    markAsDismissed = sum;
    return () => {
      queueMicrotask(() => callback1(closure_1_0));
    };
  }, items3);
  let tmp5 = null;
  if (markAsDismissed.dismissOnBlur) {
    const obj = { dismissIfNeeded };
    tmp5 = closure_11(DismissOnBlur, obj);
  }
  return tmp5;
}
function EligibleUserProfileDismissibleUpsells(navigateToShop) {
  navigateToShop = navigateToShop.navigateToShop;
  const navigateToPremium = navigateToShop.navigateToPremium;
  ({ hasCustomProfileTheme: dependencyMap, dismissOnBlur } = navigateToShop);
  if (dismissOnBlur === undefined) {
    dismissOnBlur = false;
  }
  let shouldAutoDismissRef;
  let didDismissRef;
  let currentUser;
  let trackUserProfileAction;
  closure_10 = undefined;
  let onPress;
  closure_12 = undefined;
  colors = undefined;
  const dismissOnNavigation = navigateToPremium(15761).useConfig({
    location: "UserProfileDismissibleUpsells",
  }).dismissOnNavigation;
  let obj = navigateToPremium(15761);
  let tmp = navigateToPremium;
  items = [shouldAutoDismissRef, didDismissRef];
  const stateFromStores = navigateToShop(504).useStateFromStores(items, () =>
    shouldAutoDismissRef.hasLoaded(didDismissRef.getId()),
  );
  let tmp5 = stateFromStores;
  if (stateFromStores) {
    tmp5 = dismissOnNavigation;
  }
  shouldAutoDismissRef = dismissOnBlur.useRef(tmp5);
  let items1 = [stateFromStores, dismissOnNavigation];
  const layoutEffect = obj3.useLayoutEffect(() => {
    let tmp2 = stateFromStores;
    if (stateFromStores) {
      tmp2 = dismissOnNavigation;
    }
    closure_6.current = tmp2;
  }, items1);
  didDismissRef = obj3.useRef(false);
  currentUser = closure_14();
  let obj2 = navigateToShop(504);
  trackUserProfileAction = navigateToShop(8827).useUserProfileAnalyticsContext().trackUserProfileAction;
  const tmp3Result = navigateToShop(8827);
  const items2 = [currentUser];
  const stateFromStores1 = navigateToShop(504).useStateFromStores(items2, () => currentUser.getCurrentUser());
  const tmp3Result3 = navigateToShop(504);
  closure_10 = navigateToShop(2179).isPremium(stateFromStores1);
  const items3 = [navigateToShop, trackUserProfileAction];
  onPress = obj3.useCallback(() => {
    trackUserProfileAction({ action: TrackUserProfileActions.VISIT_SHOP });
    navigateToShop();
  }, items3);
  const items4 = [navigateToPremium, trackUserProfileAction];
  closure_12 = obj3.useCallback(() => {
    trackUserProfileAction({ action: TrackUserProfileActions.GET_PREMIUM });
    navigateToPremium();
  }, items4);
  const items5 = [navigateToPremium, trackUserProfileAction];
  colors = obj3.useCallback(() => {
    trackUserProfileAction({ action: TrackUserProfileActions.VIEW_PREMIUM_PERKS });
    navigateToPremium();
  }, items5);
  let tmp8 = null;
  if (stateFromStores) {
    let obj4 = { contentTypes: null, children: null };
    const items6 = [tmp3(5019).DismissibleContent.USER_PROFILE_PREMIUM_AND_SHOP_ENTRY_POINTS];
    obj4.contentTypes = items6;
    obj4.children = function children(markAsDismissed) {
      markAsDismissed = markAsDismissed.markAsDismissed;
      let ShopIcon = navigateToShop;
      let tmp = dependencyMap;
      if (
        markAsDismissed.visibleContent !==
        navigateToShop(dependencyMap[13]).DismissibleContent.USER_PROFILE_PREMIUM_AND_SHOP_ENTRY_POINTS
      ) {
        return null;
      } else {
        const obj = {
          borderWidth: 2,
          direction: ShopIcon(tmp[20]).GradientBorder.Direction.VERTICAL,
          colors,
          borderRadius: navigateToPremium(tmp[11]).radii.lg,
          children: null,
        };
        const obj2 = {};
        let tmp17Result5 = currentUser;
        const merged = Object.assign(currentUser.upsellContainer);
        const tmp2 = closure_2 ? tmp17Result5.customProfileThemeUpsellContainer : {};
        let obj3 = { style: null, children: null };
        const merged1 = Object.assign(tmp2);
        obj3.style = obj2;
        let tmp17Result = dismissOnNavigation;
        if (dismissOnNavigation) {
          const obj4 = { markAsDismissed, didDismissRef, shouldAutoDismissRef, dismissOnBlur };
          tmp17Result = onPress(DismissAfterFirstView, obj4);
        }
        items = [tmp17Result, ,];
        const obj5 = { style: tmp17Result5.header, children: null };
        const obj6 = { accessibilityRole: "header", variant: "body-sm/semibold", children: null };
        const intl = ShopIcon(tmp[22]).intl;
        obj6.children = intl.string(ShopIcon(tmp[22]).t.EIYbj6);
        const items1 = [onPress(ShopIcon(tmp[21]).Text, obj6)];
        const obj7 = { accessibilityRole: "button", accessibilityLabel: null, onPress: null, children: null };
        const intl2 = ShopIcon(tmp[22]).intl;
        obj7.accessibilityLabel = intl2.string(ShopIcon(tmp[22]).t["6Xcq+Y"]);
        obj7.onPress = function onPress() {
          closure_7.current = true;
          markAsDismissed(ContentDismissActionType.USER_DISMISS);
        };
        obj7.children = onPress(ShopIcon(tmp[24]).XSmallIcon, { size: "sm" });
        items1[1] = onPress(ShopIcon(tmp[23]).PressableOpacity, obj7);
        obj5.children = items1;
        items[1] = closure_12(dismissOnNavigation, obj5);
        let obj8 = { style: tmp17Result5.upsellButtonsContainer, children: null };
        let obj9 = { style: tmp17Result5.upsellButton, children: null };
        let Button = ShopIcon(tmp[25]).Button;
        const intl3 = ShopIcon(tmp[22]).intl;
        const string = intl3.string;
        const t = ShopIcon(tmp[22]).t;
        if (closure_10) {
          let stringResult = string(t["0Q61kF"]);
        } else {
          stringResult = string(t.x6rkDp);
        }
        let obj10 = {
          text: stringResult,
          onPress: closure_10 ? colors : closure_12,
          icon: onPress(ShopIcon(tmp[26]).NitroWheelIcon, { size: "sm" }),
          iconPosition: "start",
          variant: "secondary",
          shiny: true,
        };
        obj9.children = onPress(Button, obj10);
        obj9 = [,];
        obj9[0] = onPress(dismissOnNavigation, obj9);
        const obj11 = { style: tmp17Result5.upsellButton, children: null };
        Button = ShopIcon(tmp[25]).Button;
        const obj22 = { text: null, onPress: null, icon: null, iconPosition: "start", variant: "secondary" };
        const intl4 = ShopIcon(tmp[22]).intl;
        obj22.text = intl4.string(ShopIcon(tmp[22]).t.pWG4ze);
        obj22.onPress = onPress;
        ShopIcon = ShopIcon(tmp[27]).ShopIcon;
        tmp = onPress(ShopIcon, { size: "sm" });
        obj22.icon = tmp;
        tmp17Result5 = onPress(Button, obj22);
        obj11.children = tmp17Result5;
        obj10 = onPress(dismissOnNavigation, obj11);
        obj9[1] = obj10;
        obj8.children = obj9;
        obj8 = closure_12(dismissOnNavigation, obj8);
        items[2] = obj8;
        obj3.children = items;
        obj3 = closure_12(dismissOnNavigation, obj3);
        obj.children = obj3;
        onPress(ShopIcon(tmp[20]).GradientBorder, obj);
        const tmp17Result4 = onPress(dismissOnNavigation, obj9);
      }
    };
    tmp8 = onPress(tmp(11345), obj4);
    const tmpResult = tmp(11345);
  }
  return tmp8;
}
const View = fn(17).View;
const TrackUserProfileActions = fn(8713).TrackUserProfileActions;
const ContentDismissActionType = fn(5032).ContentDismissActionType;
const jsxProd = fn(21);
({ jsx: closure_11, jsxs: closure_12 } = jsxProd);
let items = [...fn(5988).Gradients.PREMIUM_GUILD];
let closure_13 = items.reverse();
const createStyles = fn(5186);
let obj2 = {
  upsellContainer: {
    paddingVertical: 16,
    paddingHorizontal: 12,
    borderRadius: nativeDefault.radii.lg,
    backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH,
  },
  customProfileThemeUpsellContainer: null,
  header: null,
  upsellButtonsContainer: null,
  upsellButton: null,
};
let obj3 = {
  paddingVertical: 16,
  paddingHorizontal: 12,
  borderRadius: nativeDefault.radii.lg,
  backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH,
};
obj2.customProfileThemeUpsellContainer = {
  backgroundColor: nativeDefault.colors.PROFILE_GRADIENT_OVERLAY_SYNCED_WITH_USER_THEME,
};
obj2.header = { display: "flex", flexDirection: "row", justifyContent: "space-between", alignItems: "center" };
obj2.upsellButtonsContainer = {
  display: "flex",
  flexDirection: "row",
  justifyContent: "space-between",
  flexWrap: "wrap",
  gap: 10,
  marginTop: 12,
};
obj2.upsellButton = { flex: 1 };
let closure_14 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_profile/native/UserProfileDismissibleUpsells.tsx");

export default function UserProfileDismissibleUpsells(arg0) {
  if (obj.useIsPrivacyNoticeVisible()) {
    let tmp2Result = closure_1_11(UserProfilePrivacyNoticeDefault, {});
  } else {
    const obj2 = {};
    const merged = Object.assign(arg0);
    tmp2Result = closure_1_11(EligibleUserProfileDismissibleUpsells, obj2);
  }
  return tmp2Result;
}
