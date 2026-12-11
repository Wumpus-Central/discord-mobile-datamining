// discord_app/modules/user_profile/native/EditWishlistActionSheet.tsx
import Discord from "../../../index.native.tsx";
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import WishlistActionCreatorsDefault from "../../wishlists/WishlistActionCreators.tsx";
import UserProfileAnalyticsUtils from "../UserProfileAnalyticsUtils.tsx";
import WishlistVisibility2 from "../../../../discord_common/js/shared/shared-constants/WishlistVisibility.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";
import AccessibilityStore from "../../a11y/AccessibilityStore.tsx";
import WishlistStore from "../../wishlists/WishlistStore.tsx";
import UserStore from "../../../stores/UserStore.tsx";
import UserProfileStore from "../UserProfileStore.tsx";

const require = globalThis.__r;

require = fn;
get_ActivityIndicator = fn(17);
({ ActivityIndicator: closure_6, View: metroImportDefault } = get_ActivityIndicator);
const getWishlistProductLines = fn(8782).getWishlistProductLines;
let closure_13 = fn(8774).TrackUserProfileWishlistActions;
const ACTION_SHEET_MAX_WIDTH = fn(7648).ACTION_SHEET_MAX_WIDTH;
const jsxProd = fn(21);
({ jsx: closure_15, jsxs: closure_16 } = jsxProd);
const createStyles = fn(5238);
let obj2 = {
  container: { flex: 1, paddingHorizontal: nativeDefault.space.PX_16 },
  loadingContainer: null,
  toggleRow: null,
  itemsContainer: null,
  itemWrapper: null,
  deleteButton: null,
};
let obj3 = { flex: 1, paddingHorizontal: nativeDefault.space.PX_16 };
obj2.loadingContainer = {
  flex: 1,
  justifyContent: "center",
  alignItems: "center",
  paddingTop: nativeDefault.space.PX_48,
};
let obj4 = { flex: 1, justifyContent: "center", alignItems: "center", paddingTop: nativeDefault.space.PX_48 };
obj2.toggleRow = { marginBottom: nativeDefault.space.PX_16 };
obj2.itemsContainer = { alignSelf: "center", flexDirection: "row", flexWrap: "wrap", gap: 16 };
obj2.itemWrapper = { position: "relative" };
const rect = { position: "absolute", top: nativeDefault.space.PX_8, right: nativeDefault.space.PX_8, zIndex: 1 };
obj2.deleteButton = rect;
let closure_17 = createStyles.createStyles(obj2);
const LinearTransition = fn(1659).LinearTransition;
let obj5 = { marginBottom: nativeDefault.space.PX_16 };
const springifyResult = LinearTransition.springify();
const massResult = LinearTransition.springify().mass(0.8);
let closure_18 = LinearTransition.springify().mass(0.8).damping(100).stiffness(300);
let items = [
  {
    code: "(function exitingAnimation_EditWishlistActionSheetTsx1(_values){let[withTiming]=this.__closure;return{animations:{opacity:withTiming(0,{duration:150}),transform:[{scale:withTiming(0.8,{duration:150})}]},initialValues:{opacity:1,transform:[{scale:1}]}};})",
  },
  fn(5785).withTiming,
];
let closure_129_0;
[tmp4, tmp5] = items;
function exitingAnimation() {
  const obj = { animations: null, initialValues: null };
  const obj2 = { opacity: Discord, transform: null };
  items = [{ scale: require(0.8, { duration: 150 }) }];
  obj2.transform = items;
  obj.animations = obj2;
  const obj4 = { opacity: 1, transform: null };
  const items1 = [{ scale: 1 }];
  obj4.transform = items1;
  obj.initialValues = obj4;
  return obj;
}
let items1 = [tmp5];
exitingAnimation.__closure = items1;
exitingAnimation.__workletHash = 599132794769;
exitingAnimation.__initData = tmp4;
const size = fn(2);
let result = size.fileFinishedImporting("modules/user_profile/native/EditWishlistActionSheet.tsx");

export default function EditWishlistActionSheet(wishlistId) {
  wishlistId = wishlistId.wishlistId;
  _require = wishlistId;
  const analyticsContext = wishlistId.analyticsContext;
  ({ analyticsLocations, isUserProfileEditingRefresh } = wishlistId);
  if (isUserProfileEditingRefresh === undefined) {
    isUserProfileEditingRefresh = false;
  }
  let analyticsLocations2;
  c6 = undefined;
  let stateFromStores;
  let stateFromStores2;
  value = undefined;
  closure_10 = undefined;
  closure_11 = undefined;
  const tmp = closure_17();
  asyncGeneratorStep = tmp;
  items = [stateFromStores2];
  _slicedToArray = require("initialize").useStateFromStores(items, () => stateFromStores2.useReducedMotion);
  let obj = require("initialize");
  if (analyticsLocations == null) {
    analyticsLocations = [];
  }
  analyticsLocations2 = analyticsContext(isUserProfileEditingRefresh[18])(
    analyticsLocations,
    tmp4(tmp3[19]).USER_PROFILE_EDIT_WISHLIST_ACTION_SHEET,
  ).analyticsLocations;
  let obj2 = { maxWidth: ACTION_SHEET_MAX_WIDTH };
  let tmp5 = analyticsContext(isUserProfileEditingRefresh[18]);
  ({ cardWidth: c6, rowWidth } = analyticsContext(isUserProfileEditingRefresh[20])({
    maxWidth: ACTION_SHEET_MAX_WIDTH,
  }));
  if (null != rowWidth) {
    let obj3 = { width: rowWidth };
    const tmp7 = obj3;
  }
  let tmp6 = analyticsContext(isUserProfileEditingRefresh[20])({ maxWidth: ACTION_SHEET_MAX_WIDTH });
  const items1 = [value];
  stateFromStores = require("initialize").useStateFromStores(items1, () => WishlistStore.getWishlist(closure_0));
  let tmp2Result = require("initialize");
  const items2 = [value];
  const stateFromStores1 = require("initialize").useStateFromStores(items2, () => WishlistStore.isFetching(closure_0));
  const tmp2Result3 = require("initialize");
  const items3 = [closure_11, UserProfileStore];
  stateFromStores2 = require("initialize").useStateFromStores(items3, () => {
    const currentUser = UserStore.getCurrentUser();
    let wishlistSettings = null;
    if (null != currentUser) {
      wishlistSettings = UserProfileStore.getWishlistSettings(currentUser.id, closure_0);
    }
    return wishlistSettings;
  });
  [value, closure_10] = analyticsLocations2.useState(true);
  let visibility;
  if (stateFromStores2 != null) {
    visibility = stateFromStores2.visibility;
  }
  const items4 = [visibility];
  const effect = analyticsLocations2.useEffect(() => {
    let visibility;
    if (stateFromStores2 != null) {
      visibility = stateFromStores2.visibility;
    }
    if (null != visibility) {
      closure_10(stateFromStores2.visibility === WishlistVisibility2.WishlistVisibility.PUBLIC);
    }
  }, items4);
  const items5 = [stateFromStores];
  const memo = obj7.useMemo(() => {
    let found;
    if (stateFromStores != null) {
      items = stateFromStores.items;
      found = items.filter((item) =>
        wishlistId(isUserProfileEditingRefresh[22]).isEligibleWishlistItemOnMobile(item, { isWishlistOwner: true }),
      );
    }
    if (found == null) {
      found = [];
    }
    return found;
  }, items5);
  const items6 = [wishlistId, value, stateFromStores, analyticsContext, analyticsLocations2];
  const callback = obj7.useCallback(() => {
    const WishlistVisibility = WishlistVisibility2.WishlistVisibility;
    closure_10(!first);
    const result = WishlistActionCreatorsDefault.updateWishlistVisibility(
      wishlistId,
      first ? WishlistVisibility.PRIVATE : WishlistVisibility.PUBLIC,
    );
    const tmp2 = first ? WishlistVisibility.PRIVATE : WishlistVisibility.PUBLIC;
    const obj3 = {};
    const merged = Object.assign(analyticsContext);
    obj3.analyticsLocations = analyticsLocations2;
    obj3.wishlistId = wishlistId;
    obj3.action = first ? constants.WISHLIST_TOGGLE_PRIVATE : constants.WISHLIST_TOGGLE_PUBLIC;
    let tmp8;
    if (null != stateFromStores) {
      tmp8 = getWishlistProductLines(tmp7);
    }
    obj3.productLines = tmp8;
    const result1 = UserProfileAnalyticsUtils.trackUserProfileWishlistAction(obj3);
  }, items6);
  _require = asyncGeneratorStep(async (arg0) => {
    closure_1 = tmp3;
    await analyticsContext(isUserProfileEditingRefresh[23]).removeSkuFromWishlist(
      closure_0,
      closure_0,
      analyticsLocations2,
    );
    if (1 === tmp7) {
      c3 = 0;
      const obj7 = { text: null };
      const intl = wishlistId(isUserProfileEditingRefresh[26]).intl;
      obj7.text = intl.string(wishlistId(isUserProfileEditingRefresh[26]).t["rTU7/z"]);
      analyticsContext(isUserProfileEditingRefresh[25]).open("WISHLIST_REMOVE_ITEM_ERROR", obj7);
      c4 = 3;
      analyticsContext(isUserProfileEditingRefresh[25]);
    } else if (arg0 === 1) {
      c4 = 3;
      throw value;
    } else if (arg0 !== 2) {
      c3 = 0;
    }
    return value;
  });
  const items7 = [wishlistId, analyticsLocations2];
  closure_11 = obj7.useCallback(function () {
    const self = this;
    const apply = closure_0.apply;
    if (typeof apply === "unknown") {
      let applyArgumentsResult = HermesBuiltin.applyArguments(self);
    } else {
      applyArgumentsResult = apply(self, arguments);
    }
    return applyArgumentsResult;
  }, items7);
  let obj4 = { scrollable: true, startExpanded: true, title: null, children: null };
  const tmp2Result4 = require("initialize");
  let intl = tmp2(tmp3[26]).intl;
  obj4.title = intl.string(require("util").t["OEgx/4"]);
  let obj5 = {
    contentContainerStyle: { paddingBottom: analyticsContext(isUserProfileEditingRefresh[17])().bottom },
    children: null,
  };
  let obj6 = { style: tmp.container, children: null };
  const obj8 = { style: tmp.toggleRow, children: null };
  const obj9 = { hasIcons: false, children: null };
  const obj10 = { label: null, subLabel: null, value: null, onValueChange: null };
  let intl2 = tmp2(tmp3[26]).intl;
  obj10.label = intl2.string(require("util").t.b2nFyA);
  const intl3 = tmp2(tmp3[26]).intl;
  obj10.subLabel = intl3.string(require("util").t.dw58pE);
  obj10.value = value;
  obj10.onValueChange = callback;
  obj9.children = closure_15(require("TableSwitchRow").TableSwitchRow, obj10);
  obj8.children = closure_15(require("TableRowGroup").TableRowGroup, obj9);
  const items8 = [closure_15(stateFromStores, obj8)];
  if (stateFromStores1) {
    if (null == stateFromStores) {
      let obj11 = { style: tmp.loadingContainer, children: closure_15(c6, {}) };
      let tmp16Result = closure_15(tmp19, obj11);
    }
    items8[1] = tmp16Result;
    obj6.children = items8;
    obj5.children = closure_16(tmp19, obj6);
    obj4.children = closure_15(tmp2(tmp3[28]).BottomSheetScrollView, obj5);
    return closure_15(tmp4Result, obj4);
  }
  tmp16Result = null;
  if (0 !== memo.length) {
    const obj12 = { style: null, children: null };
    const items9 = [tmp.itemsContainer, tmp7];
    obj12.style = items9;
    obj12.children = memo.map((sku) => {
      let skuId = sku;
      wishlistId = sku;
      if (null == sku.sku) {
        return null;
      } else {
        let str = isUserProfileEditingRefresh;
        const obj = { style: itemWrapper.itemWrapper, exiting: null, layout: null, children: null };
        let tmp5;
        if (!closure_4) {
          tmp5 = exitingAnimation;
        }
        obj.exiting = tmp5;
        let tmp6;
        if (!closure_4) {
          tmp6 = closure_1_18;
        }
        obj.layout = tmp6;
        const obj3 = { sku: null, isOwned: null, size: null, backgroundColor: null, accessibilityHidden: true };
        ({ sku: obj2.sku, isOwned: obj2.isOwned } = skuId);
        obj3.size = size;
        obj3.backgroundColor = analyticsContext(str[13]).colors.BACKGROUND_SURFACE_HIGHEST;
        items = [closure_1_15(analyticsContext(str[31]), obj3)];
        let obj4 = { style: itemWrapper.deleteButton, children: null };
        let stringResult = wishlistId;
        let str2 = "primary-overlay";
        if (isUserProfileEditingRefresh) {
          str2 = "secondary-overlay";
        }
        let obj5 = { variant: str2, size: "sm", icon: null, onPress: null, accessibilityLabel: null };
        if (isUserProfileEditingRefresh) {
          let TrashIcon = stringResult(str[33]).HeartIcon;
        } else {
          TrashIcon = stringResult(str[34]).TrashIcon;
        }
        const obj6 = { size: "sm", color: analyticsContext(str[13]).colors.ICON_FEEDBACK_CRITICAL };
        obj5.icon = closure_1_15(TrashIcon, obj6);
        obj5.onPress = function onPress() {
          return closure_11(sku.skuId);
        };
        const intl = stringResult(str[26]).intl;
        const obj11 = { productName: skuId.skuName };
        const formatToPlainStringResult = intl.formatToPlainString(stringResult(str[26]).t["IBBF8/"], obj11);
        if (skuId.isOwned) {
          const intl2 = stringResult(str[26]).intl;
          stringResult = intl2.string(stringResult(str[26]).t["6cfuDj"]);
          const _HermesInternal = HermesInternal;
          str = "";
          let combined = "" + formatToPlainStringResult + ", " + stringResult;
        } else {
          combined = formatToPlainStringResult;
        }
        obj5.accessibilityLabel = combined;
        obj5 = closure_1_15(wishlistId(str[32]).IconButton, obj5);
        obj4.children = obj5;
        obj4 = closure_1_15(stateFromStores, obj4);
        items[1] = obj4;
        obj.children = items;
        skuId = skuId.skuId;
        closure_1_16(analyticsContext(isUserProfileEditingRefresh[14]).View, obj, skuId);
        const tmp2Result = analyticsContext(str[31]);
      }
    });
    tmp16Result = closure_15(tmp19, obj12);
  }
  tmp4Result = analyticsContext(isUserProfileEditingRefresh[27]);
}
