// discord_app/modules/user_profile/native/EditWishlistActionSheet.tsx
import Discord from "../../../index.native.tsx";
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../intl/index.native.tsx";
import DragHandle from "../../../design/components/DragHandle/native/DragHandle.native.tsx";
import LegacyBaseButton from "../../../../_runtime/07119_LegacyBaseButton.js";
import WishlistActionCreatorsDefault from "../../wishlists/WishlistActionCreators.tsx";
import UserProfileAnalyticsUtils from "../UserProfileAnalyticsUtils.tsx";
import WishlistItemCardDefault from "../../wishlists/native/WishlistItemCard.tsx";
import WishlistUtils from "../../wishlists/WishlistUtils.tsx";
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
function getMovedAnnouncement(from, to) {
  const intl = util.intl;
  return intl.formatToPlainString(util.t["1EcOrf"], { from, to });
}
get_ActivityIndicator = fn(17);
({ ActivityIndicator: closure_6, View: metroImportDefault } = get_ActivityIndicator);
const getWishlistProductLines = fn(8899).getWishlistProductLines;
let closure_13 = fn(8891).TrackUserProfileWishlistActions;
const ACTION_SHEET_MAX_WIDTH = fn(7749).ACTION_SHEET_MAX_WIDTH;
const jsxProd = fn(21);
({ jsx: closure_15, Fragment: closure_16, jsxs: closure_17 } = jsxProd);
const remove = "remove";
const createStyles = fn(5327);
let obj2 = {
  container: { flex: 1, paddingHorizontal: nativeDefault.space.PX_16 },
  loadingContainer: null,
  toggleRow: null,
  reorderDescription: null,
  reorderGrid: null,
  dragHandle: null,
  reorderRemoveButton: null,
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
let obj5 = { marginBottom: nativeDefault.space.PX_16 };
obj2.reorderDescription = { marginBottom: nativeDefault.space.PX_12 };
obj2.reorderGrid = { alignSelf: "center" };
let obj6 = { marginBottom: nativeDefault.space.PX_12 };
obj2.dragHandle = { position: "absolute", top: nativeDefault.space.PX_8, start: 0 };
let obj7 = { position: "absolute", top: nativeDefault.space.PX_8, start: 0 };
obj2.reorderRemoveButton = { position: "absolute", top: nativeDefault.space.PX_8, end: nativeDefault.space.PX_8 };
obj2.itemsContainer = { alignSelf: "center", flexDirection: "row", flexWrap: "wrap", gap: 16 };
obj2.itemWrapper = { position: "relative" };
const rect = { position: "absolute", top: nativeDefault.space.PX_8, right: nativeDefault.space.PX_8, zIndex: 1 };
obj2.deleteButton = rect;
let closure_19 = createStyles.createStyles(obj2);
const LinearTransition = fn(1661).LinearTransition;
const obj8 = { position: "absolute", top: nativeDefault.space.PX_8, end: nativeDefault.space.PX_8 };
const springifyResult = LinearTransition.springify();
const massResult = LinearTransition.springify().mass(0.8);
let closure_20 = LinearTransition.springify().mass(0.8).damping(100).stiffness(300);
let items = [
  {
    code: "(function exitingAnimation_EditWishlistActionSheetTsx1(_values){let[withTiming]=this.__closure;return{animations:{opacity:withTiming(0,{duration:150}),transform:[{scale:withTiming(0.8,{duration:150})}]},initialValues:{opacity:1,transform:[{scale:1}]}};})",
  },
  fn(5881).withTiming,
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
  let cardWidth;
  let stateFromStores;
  let stateFromStores2;
  value = undefined;
  closure_10 = undefined;
  let memo;
  let memo2;
  let callback1;
  const tmp = closure_19();
  asyncGeneratorStep = tmp;
  let tmp26Result2 = isUserProfileEditingRefresh;
  items = [stateFromStores2];
  _slicedToArray = require("initialize").useStateFromStores(items, () => stateFromStores2.useReducedMotion);
  let tmp4 = analyticsContext;
  let obj = require("initialize");
  const animatedRef = require("../../../../_runtime/metro/01661__.js").useAnimatedRef();
  let obj2 = require("../../../../_runtime/metro/01661__.js");
  if (analyticsLocations == null) {
    analyticsLocations = [];
  }
  analyticsLocations2 = analyticsContext(isUserProfileEditingRefresh[19])(
    analyticsLocations,
    tmp4(tmp26Result2[20]).USER_PROFILE_EDIT_WISHLIST_ACTION_SHEET,
  ).analyticsLocations;
  let tmp7 = tmp4(tmp26Result2[21])({ maxWidth: ACTION_SHEET_MAX_WIDTH });
  cardWidth = tmp7.cardWidth;
  const rowWidth = tmp7.rowWidth;
  if (null != rowWidth) {
    let obj4 = { width: rowWidth };
    let tmp8 = obj4;
  }
  let obj3 = { maxWidth: ACTION_SHEET_MAX_WIDTH };
  let tmp6 = analyticsContext(isUserProfileEditingRefresh[19]);
  const items1 = [value];
  stateFromStores = require("initialize").useStateFromStores(items1, () => WishlistStore.getWishlist(closure_0));
  let tmp2Result = require("initialize");
  let items2 = [value];
  const stateFromStores1 = require("initialize").useStateFromStores(items2, () => WishlistStore.isFetching(closure_0));
  const tmp2Result3 = require("initialize");
  const items3 = [memo, memo2];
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
  memo = obj8.useMemo(() => {
    let found;
    if (stateFromStores != null) {
      items = stateFromStores.items;
      found = items.filter((item) =>
        wishlistId(isUserProfileEditingRefresh[23]).isEligibleWishlistItemOnMobile(item, { isWishlistOwner: true }),
      );
    }
    if (found == null) {
      found = [];
    }
    return found;
  }, items5);
  const items6 = [memo];
  const items7 = [memo];
  const memo1 = obj8.useMemo(() => {
    const found = memo.filter((sku) => null != sku.sku);
    return found.map((skuId) => skuId.skuId);
  }, items6);
  memo2 = obj8.useMemo(
    () =>
      new Map(
        memo.map((skuId) => {
          items = [skuId.skuId, skuId];
          return items;
        }),
      ),
    items7,
  );
  const items8 = [wishlistId, value, stateFromStores, analyticsContext, analyticsLocations2];
  const callback = obj8.useCallback(() => {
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
  }, items8);
  _require = asyncGeneratorStep(async (arg0) => {
    closure_1 = tmp3;
    await analyticsContext(isUserProfileEditingRefresh[24]).removeSkuFromWishlist(
      closure_0,
      closure_0,
      analyticsLocations2,
    );
    if (1 === tmp7) {
      c3 = 0;
      const obj7 = { text: null };
      const intl2 = wishlistId(isUserProfileEditingRefresh[16]).intl;
      obj7.text = intl2.string(wishlistId(isUserProfileEditingRefresh[16]).t["rTU7/z"]);
      analyticsContext(isUserProfileEditingRefresh[27]).open("WISHLIST_REMOVE_ITEM_ERROR", obj7);
      c4 = 3;
      analyticsContext(isUserProfileEditingRefresh[27]);
    } else if (arg0 === 1) {
      c4 = 3;
      throw value;
    } else if (arg0 !== 2) {
      if (c2) {
        const AccessibilityAnnouncer = wishlistId(isUserProfileEditingRefresh[26]).AccessibilityAnnouncer;
        const intl = wishlistId(isUserProfileEditingRefresh[16]).intl;
        AccessibilityAnnouncer.announce(intl.string(wishlistId(isUserProfileEditingRefresh[16]).t.DSXOiP));
      }
      c3 = 0;
    }
    return value;
  });
  const items9 = [wishlistId, analyticsLocations2, isUserProfileEditingRefresh];
  callback1 = obj8.useCallback(function () {
    const self = this;
    const apply = closure_0.apply;
    if (typeof apply === "unknown") {
      let applyArgumentsResult = HermesBuiltin.applyArguments(self);
    } else {
      applyArgumentsResult = apply(self, arguments);
    }
    return applyArgumentsResult;
  }, items9);
  const items10 = [wishlistId, analyticsLocations2];
  const items11 = [memo2];
  const callback2 = obj8.useCallback((arg0, id) => {
    id = id.id;
    const toIndex = id.toIndex;
    closure_1 = undefined;
    const wishlist = WishlistStore.getWishlist(closure_0);
    if (null == wishlist) {
      return false;
    } else {
      if (toIndex > id.fromIndex) {
        let tmp3 = arg0[toIndex - 1];
      } else {
        tmp3 = arg0[toIndex + 1];
      }
      closure_1 = tmp3;
      items = wishlist.items;
      const findIndexResult = items.findIndex((skuId) => skuId.skuId === id);
      const items2 = wishlist.items;
      const findIndexResult1 = items2.findIndex((skuId) => skuId.skuId === closure_1);
      if (findIndexResult >= 0) {
        if (findIndexResult1 >= 0) {
          const obj = WishlistUtils;
          const reorderedWishlistData = obj.buildReorderedWishlistData(
            wishlist,
            wishlist.items,
            findIndexResult,
            findIndexResult1,
          );
          ({ newWishlistData, previousSkuId, nextSkuId } = reorderedWishlistData);
          const obj3 = { previousSkuId, nextSkuId, newWishlistData, analyticsLocations: analyticsLocations2 };
          WishlistActionCreatorsDefault.reorderWishlistItem(closure_0, id, obj3);
          return true;
        }
      }
      return false;
    }
  }, items10);
  let callback3 = obj8.useCallback((arg0) => {
    value = memo2.get(arg0);
    let str = "";
    if (null != value) {
      str = WishlistUtils.getWishlistItemAccessibilityLabel(value);
    }
    return str;
  }, items11);
  const items12 = [callback1];
  const memo3 = obj8.useMemo(() => {
    const obj = { name, label: null };
    const intl = wishlistId(isUserProfileEditingRefresh[16]).intl;
    obj.label = intl.string(wishlistId(isUserProfileEditingRefresh[16]).t.yr9TTf);
    items = [obj];
    return items;
  }, []);
  const items13 = [memo2, cardWidth, tmp];
  const callback4 = obj8.useCallback((arg0, arg1) => {
    if (arg1 === remove) {
      callback1(arg0);
    }
  }, items12);
  const items14 = [memo2, tmp, callback1];
  const callback5 = obj8.useCallback((arg0, gesture) => {
    value = memo2.get(arg0);
    let sku;
    if (value != null) {
      sku = value.sku;
    }
    let tmp3 = null;
    if (null != sku) {
      tmp3 = null;
      if (null != cardWidth) {
        const obj = { children: null };
        const obj3 = { sku: null, isOwned: null, size: null, backgroundColor: null, accessibilityHidden: true };
        ({ sku: obj2.sku, isOwned: obj2.isOwned } = value);
        obj3.size = tmp4;
        obj3.backgroundColor = nativeDefault.colors.BACKGROUND_SURFACE_HIGHEST;
        items = [colors(WishlistItemCardDefault, obj3)];
        const obj4 = { gesture, children: null };
        const obj5 = { style: closure_3.dragHandle, children: null };
        const obj9 = { variant: "overlay", size: "sm", borderRadius: { topStart: 0, bottomStart: 0 } };
        obj5.children = colors(DragHandle.DragHandle, obj9);
        obj4.children = colors(metroImportDefault, obj5);
        items[1] = colors(LegacyBaseButton.GestureDetector, obj4);
        obj.children = items;
        tmp3 = closure_2_17(closure_2_16, obj);
      }
    }
    return tmp3;
  }, items13);
  const callback6 = obj8.useCallback((arg0) => {
    wishlistId = arg0;
    value = memo2.get(arg0);
    let tmp2 = null;
    if (null != value) {
      const obj = { style: closure_3.reorderRemoveButton, children: null };
      const obj2 = { variant: "secondary-overlay", size: "sm", icon: null, onPress: null, accessibilityLabel: null };
      const obj3 = {
        size: "sm",
        color: analyticsContext(isUserProfileEditingRefresh[13]).colors.ICON_FEEDBACK_CRITICAL,
      };
      obj2.icon = closure_1_15(wishlistId(isUserProfileEditingRefresh[32]).HeartIcon, obj3);
      obj2.onPress = function onPress() {
        return callback1(closure_0);
      };
      obj2.accessibilityLabel = wishlistId(isUserProfileEditingRefresh[23]).getRemoveFromWishlistAccessibilityLabel(
        value,
      );
      obj.children = closure_1_15(wishlistId(isUserProfileEditingRefresh[31]).IconButton, obj2);
      tmp2 = closure_1_15(stateFromStores, obj);
      const obj4 = wishlistId(isUserProfileEditingRefresh[23]);
    }
    return tmp2;
  }, items14);
  let obj5 = { scrollable: true, startExpanded: true, title: null, children: null };
  const tmp2Result4 = require("initialize");
  let intl = tmp2(tmp26Result2[16]).intl;
  obj5.title = intl.string(require("util").t["OEgx/4"]);
  let obj6 = {
    ref: animatedRef,
    contentContainerStyle: { paddingBottom: analyticsContext(isUserProfileEditingRefresh[18])().bottom },
    children: null,
  };
  let obj7 = { style: tmp.container, children: null };
  let obj9 = { style: tmp.toggleRow, children: null };
  let obj10 = { hasIcons: false, children: null };
  const obj11 = { label: null, subLabel: null, value: null, onValueChange: null };
  let intl2 = tmp2(tmp26Result2[16]).intl;
  obj11.label = intl2.string(require("util").t.b2nFyA);
  const intl3 = tmp2(tmp26Result2[16]).intl;
  obj11.subLabel = intl3.string(require("util").t.dw58pE);
  obj11.value = value;
  obj11.onValueChange = callback;
  obj10.children = closure_15(require("TableSwitchRow").TableSwitchRow, obj11);
  obj9.children = closure_15(require("TableRowGroup").TableRowGroup, obj10);
  const items15 = [closure_15(stateFromStores, obj9)];
  if (stateFromStores1) {
    if (null == stateFromStores) {
      const obj12 = { style: tmp.loadingContainer, children: closure_15(cardWidth, {}) };
      let tmp26Result = closure_15(tmp29, obj12);
    }
    items15[1] = tmp26Result;
    obj7.children = items15;
    obj6.children = closure_17(tmp29, obj7);
    obj5.children = closure_15(tmp2(tmp26Result2[36]).BottomSheetScrollView, obj6);
    return closure_15(tmp4Result, obj5);
  }
  tmp26Result = null;
  if (0 !== memo.length) {
    if (isUserProfileEditingRefresh) {
      const obj13 = { children: null };
      const obj14 = { variant: "body-sm/medium", color: "text-subtle", style: tmp.reorderDescription, children: null };
      const intl4 = tmp2(tmp26Result2[16]).intl;
      obj14.children = intl4.string(tmp2(tmp26Result2[16]).t["S7X7/T"]);
      const items16 = [closure_15(tmp2(tmp26Result2[33]).Text, obj14)];
      const obj15 = { style: null, children: null };
      const items17 = [tmp.reorderGrid];
      const obj16 = { width: rowWidth };
      items17[1] = obj16;
      obj15.style = items17;
      tmp4 = tmp4(tmp26Result2[34]);
      const obj17 = {
        ids: memo1,
        columns: tmp7.columns,
        itemWidth: cardWidth,
        itemHeight: cardWidth,
        gap: 16,
        scrollRef: animatedRef,
        getItemAccessibilityLabel: callback3,
        getMovedAnnouncement: null,
        onCommitOrder: null,
        renderItem: null,
        renderOverlay: null,
        extraAccessibilityActions: null,
        onExtraAccessibilityAction: null,
      };
      callback3 = getMovedAnnouncement;
      obj17.getMovedAnnouncement = getMovedAnnouncement;
      obj17.onCommitOrder = callback2;
      obj17.renderItem = callback5;
      obj17.renderOverlay = callback6;
      obj17.extraAccessibilityActions = memo3;
      obj17.onExtraAccessibilityAction = callback4;
      tmp26Result2 = closure_15(tmp4, obj17);
      obj15.children = tmp26Result2;
      items16[1] = closure_15(tmp29, obj15);
      obj13.children = items16;
      let tmp26Result3 = closure_17(closure_16, obj13);
    }
    const obj18 = { style: null, children: null };
    const items18 = [tmp.itemsContainer, tmp8];
    obj18.style = items18;
    obj18.children = memo.map((sku) => {
      let skuId = sku;
      wishlistId = sku;
      if (null == sku.sku) {
        return null;
      } else {
        let removeFromWishlistAccessibilityLabel = isUserProfileEditingRefresh;
        const obj = { style: closure_3.itemWrapper, exiting: null, layout: null, children: null };
        let tmp6;
        if (!closure_4) {
          tmp6 = exitingAnimation;
        }
        obj.exiting = tmp6;
        let tmp7;
        if (!closure_4) {
          tmp7 = closure_1_20;
        }
        obj.layout = tmp7;
        const obj3 = { sku: null, isOwned: null, size: null, backgroundColor: null, accessibilityHidden: true };
        ({ sku: obj2.sku, isOwned: obj2.isOwned } = skuId);
        obj3.size = cardWidth;
        obj3.backgroundColor = analyticsContext(
          removeFromWishlistAccessibilityLabel[13],
        ).colors.BACKGROUND_SURFACE_HIGHEST;
        items = [closure_1_15(analyticsContext(removeFromWishlistAccessibilityLabel[28]), obj3)];
        let obj5 = { style: closure_3.deleteButton, children: null };
        let obj4 = wishlistId;
        let str = "primary-overlay";
        if (isUserProfileEditingRefresh) {
          str = "secondary-overlay";
        }
        let obj6 = { variant: str, size: "sm", icon: null, onPress: null, accessibilityLabel: null };
        if (isUserProfileEditingRefresh) {
          let TrashIcon = obj4(removeFromWishlistAccessibilityLabel[32]).HeartIcon;
        } else {
          TrashIcon = obj4(removeFromWishlistAccessibilityLabel[39]).TrashIcon;
        }
        const obj10 = {
          size: "sm",
          color: analyticsContext(removeFromWishlistAccessibilityLabel[13]).colors.ICON_FEEDBACK_CRITICAL,
        };
        obj6.icon = closure_1_15(TrashIcon, obj10);
        obj6.onPress = function onPress() {
          return callback1(sku.skuId);
        };
        obj4 = obj4(removeFromWishlistAccessibilityLabel[23]);
        removeFromWishlistAccessibilityLabel = obj4.getRemoveFromWishlistAccessibilityLabel(skuId);
        obj6.accessibilityLabel = removeFromWishlistAccessibilityLabel;
        obj6 = closure_1_15(wishlistId(removeFromWishlistAccessibilityLabel[31]).IconButton, obj6);
        obj5.children = obj6;
        obj5 = closure_1_15(stateFromStores, obj5);
        items[1] = obj5;
        obj.children = items;
        skuId = skuId.skuId;
        closure_1_17(analyticsContext(isUserProfileEditingRefresh[14]).View, obj, skuId);
        const tmp2Result = analyticsContext(removeFromWishlistAccessibilityLabel[28]);
      }
    });
    tmp26Result3 = closure_15(tmp29, obj18);
  }
  tmp4Result = tmp4(tmp26Result2[35]);
}
