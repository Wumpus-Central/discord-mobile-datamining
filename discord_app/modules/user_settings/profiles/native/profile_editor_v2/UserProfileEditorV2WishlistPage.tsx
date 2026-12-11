// discord_app/modules/user_settings/profiles/native/profile_editor_v2/UserProfileEditorV2WishlistPage.tsx
import initialize from "../../../../../../discord_common/js/packages/flux/index.tsx";
import nativeDefault from "../../../../../../discord_common/js/packages/tokens/native.tsx";
import asyncRequireImpl from "../../../../../../_runtime/02125_asyncRequireImpl.js";
import ActionSheetActionCreatorsDefault from "../../../../action_sheet/native/ActionSheetActionCreators.tsx";
import AnalyticsLocationDefault from "../../../../app_analytics/AnalyticsLocation.tsx";
import CollectiblesActionCreators from "../../../../collectibles/CollectiblesActionCreators.tsx";
import UserProfileAnalyticsUtils from "../../../../user_profile/UserProfileAnalyticsUtils.tsx";
import asyncGeneratorStep from "../../../../../../_runtime/00005_asyncGeneratorStep.js";
import noop from "../../../../../../_runtime/metro/00019__.js";
import UserProfileStore from "../../../../user_profile/UserProfileStore.tsx";
import UserStore from "../../../../../stores/UserStore.tsx";

require = fn;
function WishlistContent(userId) {
  userId = userId.userId;
  _require = userId;
  const editingDisabled = userId.editingDisabled;
  noop = undefined;
  let stateFromStores;
  let wishlist;
  closure_7 = undefined;
  let tmp = closure_15();
  dependencyMap = tmp;
  let obj = dependencyMap;
  const analyticsLocations = editingDisabled(7666)().analyticsLocations;
  ({ width, ref, onLayout } = editingDisabled(8872)());
  let tmp5;
  const tmp2 = editingDisabled;
  let tmp3 = editingDisabled(8872)();
  if (null != width) {
    let obj2 = { containerWidth: width, sidePadding: 0 };
    tmp5 = obj2;
  }
  const tmp4 = editingDisabled(15757);
  ({ cardWidth: c4, rowWidth } = editingDisabled(15757)(tmp5));
  let WishlistEmptyState = _require;
  const tmp4Result = editingDisabled(15757)(tmp5);
  items = [wishlist];
  let items1 = [userId];
  stateFromStores = require("initialize").useStateFromStores(
    items,
    () => UserProfileStore.getFirstWishlistId(closure_0),
    items1,
  );
  let obj3 = require("initialize");
  wishlist = require("useWishlistHooks").useFetchWishlist({ wishlistId: stateFromStores, userId }).wishlist;
  const items2 = [wishlist];
  const memo = noop.useMemo(() => {
    let found;
    if (wishlist != null) {
      items = wishlist.items;
      found = items.filter((sku) => {
        let result = null != sku.sku;
        if (result) {
          result = userId(removeButton[18]).isEligibleWishlistItemOnMobile(sku, { isWishlistOwner: true });
          const obj = userId(removeButton[18]);
        }
        return result;
      });
    }
    if (found == null) {
      found = [];
    }
    return found;
  }, items2);
  const items3 = [userId, analyticsLocations, stateFromStores];
  const items4 = [userId, analyticsLocations, stateFromStores, wishlist];
  const callback = noop.useCallback(() => {
    const obj2 = {
      userId,
      analyticsLocations,
      wishlistId: stateFromStores,
      action: constants2.PRESS_ADD_WISHLIST_ITEM,
      productLines: null,
    };
    items = [SKUProductLines.COLLECTIBLES];
    const obj = UserProfileAnalyticsUtils;
    obj2.productLines = new Set(items);
    const result = obj.trackUserProfileWishlistAction(obj2);
    set = new Set(items);
    const obj4 = {
      analyticsSource: AnalyticsLocationDefault.USER_PROFILE_WISHLIST,
      analyticsLocations: null,
      screen: null,
    };
    const items1 = [AnalyticsLocationDefault.USER_PROFILE_WISHLIST];
    obj4.analyticsLocations = items1;
    obj4.screen = constants.FEATURED_PAGE;
    const result1 = CollectiblesActionCreators.openCollectiblesShopMobile(obj4);
  }, items3);
  const callback1 = noop.useCallback(() => {
    if (null != stateFromStores) {
      const obj2 = {
        userId,
        analyticsLocations,
        wishlistId: stateFromStores,
        action: constants2.PRESS_EDIT_WISHLIST,
        productLines: null,
      };
      let tmp3;
      if (null != wishlist) {
        tmp3 = getWishlistProductLines(tmp12);
      }
      obj2.productLines = tmp3;
      const result = UserProfileAnalyticsUtils.trackUserProfileWishlistAction(obj2);
      const obj4 = { wishlistId: stateFromStores, analyticsLocations, isUserProfileEditingRefresh: true };
      ActionSheetActionCreatorsDefault.openLazy(
        asyncRequireImpl(15938, dependencyMap.paths),
        "EditWishlistActionSheet",
        obj4,
      );
    }
  }, items4);
  _require = analyticsLocations(function* (arg0) {
    if (c4 === 2) {
      c4 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp6 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj3 = { value, done: true };
        return obj3;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      try {
        c4 = 2;
        if (0 === c2) {
          if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            const obj5 = { value, done: true };
            return obj5;
          } else {
            closure_1 = tmp3;
            if (null != stateFromStores) {
              c3 = 1;
              c2 = 2;
              c4 = 1;
              const obj6 = { value: editingDisabled(8799).removeSkuFromWishlist(tmp25, tmp24, c3), done: false };
              return obj6;
            }
          }
        } else {
          if (1 === tmp7) {
            c3 = 0;
            const obj7 = { text: null };
            const intl2 = userId(1113).intl;
            obj7.text = intl2.string(userId(1113).t["rTU7/z"]);
            editingDisabled(5953).open("WISHLIST_REMOVE_ITEM_ERROR", obj7);
            const obj2 = editingDisabled(5953);
          } else if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 !== 2) {
            const AccessibilityAnnouncer = userId(5249).AccessibilityAnnouncer;
            const intl = userId(1113).intl;
            AccessibilityAnnouncer.announce(intl.string(userId(1113).t.DSXOiP));
            c3 = 0;
          }
          c3 = 0;
          c4 = 3;
          const obj = { value, done: true };
          return obj;
        }
        c4 = 3;
      } catch (tmp29) {
        if (tmp4 === c3) {
          c4 = tmp2;
          throw tmp29;
        } else {
          c2 = tmp;
        }
      }
    }
  });
  const items5 = [stateFromStores, analyticsLocations];
  closure_7 = noop.useCallback(function () {
    const self = this;
    const apply = closure_0.apply;
    if (typeof apply === "unknown") {
      let applyArgumentsResult = HermesBuiltin.applyArguments(self);
    } else {
      applyArgumentsResult = apply(self, arguments);
    }
    return applyArgumentsResult;
  }, items5);
  let obj5 = { style: tmp.header, children: null };
  let obj6 = { variant: "body-sm/semibold", color: "text-subtle", children: null };
  let intl = require("util").intl;
  obj6.children = intl.formatToPlainString(require("util").t.r6Y1Lg, { count: memo.length });
  const items6 = [closure_12(require("Text/Text").Text, obj6)];
  const obj8 = { style: tmp.headerButtons, children: null };
  const obj9 = {
    size: "sm",
    variant: "secondary",
    icon: closure_12(require("PlusMediumIcon").PlusMediumIcon, { size: "xs" }),
    text: null,
    onPress: null,
    disabled: null,
  };
  let intl2 = require("util").intl;
  obj9.text = intl2.string(require("util").t.SDUwM0);
  obj9.onPress = callback;
  obj9.disabled = editingDisabled;
  const items7 = [closure_12(require("components/Button/Button").Button, obj9)];
  let tmp13Result = null;
  if (null != stateFromStores) {
    const obj10 = {
      size: "sm",
      variant: "secondary",
      icon: null,
      onPress: null,
      disabled: null,
      accessibilityLabel: null,
    };
    const obj11 = { size: "sm", color: tmp2(575).colors.CONTROL_SECONDARY_TEXT_DEFAULT };
    obj10.icon = closure_12(WishlistEmptyState(13137).ArrowsUpDownIcon, obj11);
    obj10.onPress = callback1;
    obj10.disabled = editingDisabled;
    const intl3 = WishlistEmptyState(1113).intl;
    obj10.accessibilityLabel = intl3.string(WishlistEmptyState(1113).t["OEgx/4"]);
    tmp13Result = closure_12(WishlistEmptyState(8100).IconButton, obj10);
  }
  items7[1] = tmp13Result;
  obj8.children = items7;
  items6[1] = closure_13(stateFromStores, obj8);
  obj5.children = items6;
  const items8 = [closure_13(stateFromStores, obj5)];
  if (null != stateFromStores) {
    if (null == wishlist) {
      const obj12 = { children: null };
      items8[1] = null;
      obj12.children = items8;
      return closure_13(closure_14, obj12);
    }
  }
  if (0 === memo.length) {
    WishlistEmptyState = WishlistEmptyState(15930).WishlistEmptyState;
    obj = {};
    closure_12(WishlistEmptyState, obj);
  } else {
    const obj13 = { ref, style: tmp.gridWrapper, onLayout, children: null };
    const items9 = [tmp.items];
    let tmp16;
    if (null != rowWidth) {
      const obj14 = { width: rowWidth };
      tmp16 = obj14;
    }
    const obj15 = { style: null, children: null };
    items9[1] = tmp16;
    obj15.style = items9;
    obj15.children = memo.map((sku) => {
      userId = sku;
      let tmp = null;
      if (null != sku.sku) {
        const obj = { sku: null, isOwned: null, size: null, backgroundColor: null, accessibilityHidden: true };
        ({ sku: obj.sku, isOwned: obj.isOwned } = sku);
        obj.size = size;
        obj.backgroundColor = editingDisabled(removeButton[11]).colors.BACKGROUND_SURFACE_HIGH;
        items = [closure_1_12(editingDisabled(removeButton[34]), obj)];
        const obj2 = { style: removeButton.removeButton, children: null };
        const obj3 = {
          size: "sm",
          variant: "secondary-overlay",
          icon: null,
          onPress: null,
          disabled: null,
          accessibilityLabel: null,
        };
        const obj4 = { size: "sm", color: editingDisabled(removeButton[11]).colors.ICON_FEEDBACK_CRITICAL };
        obj3.icon = closure_1_12(userId(removeButton[35]).HeartIcon, obj4);
        obj3.onPress = function onPress() {
          return closure_7(sku.skuId);
        };
        obj3.disabled = editingDisabled;
        const intl = userId(removeButton[12]).intl;
        const obj5 = { productName: sku.skuName };
        const formatToPlainStringResult = intl.formatToPlainString(userId(removeButton[12]).t["IBBF8/"], obj5);
        let combined = formatToPlainStringResult;
        if (sku.isOwned) {
          const intl2 = tmp10(removeButton[12]).intl;
          const _HermesInternal = HermesInternal;
          combined = "" + formatToPlainStringResult + ", " + intl2.string(tmp10(removeButton[12]).t["6cfuDj"]);
        }
        const obj6 = { children: null };
        obj3.accessibilityLabel = combined;
        obj2.children = closure_1_12(userId(removeButton[31]).IconButton, obj3);
        items[1] = closure_1_12(stateFromStores, obj2);
        obj6.children = items;
        tmp = closure_1_13(stateFromStores, obj6, sku.skuId);
        const tmp7 = editingDisabled(removeButton[34]);
      }
      return tmp;
    });
    obj13.children = closure_12(tmp12, obj15);
    closure_12(tmp12, obj13);
  }
  let obj4 = require("useWishlistHooks");
  let obj7 = { count: memo.length };
}
const View = fn(17).View;
const getWishlistProductLines = fn(8793).getWishlistProductLines;
const SKUProductLines = fn(1071).SKUProductLines;
let closure_10 = fn(1073).CollectiblesMobileShopScreen;
let closure_11 = fn(8785).TrackUserProfileWishlistActions;
const jsxProd = fn(21);
({ jsx: closure_12, jsxs: map1, Fragment: closure_14 } = jsxProd);
const createStyles = fn(5242);
let obj2 = {
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  headerButtons: { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 },
  gridWrapper: { alignItems: "center" },
  items: null,
  removeButton: null,
};
let obj3 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 };
obj2.items = { flexDirection: "row", flexWrap: "wrap", gap: nativeDefault.space.PX_16 };
let obj4 = { flexDirection: "row", flexWrap: "wrap", gap: nativeDefault.space.PX_16 };
obj2.removeButton = { position: "absolute", top: nativeDefault.space.PX_8, end: nativeDefault.space.PX_8, zIndex: 1 };
let closure_15 = createStyles.createStyles(obj2);
const size = fn(2);
let result = size.fileFinishedImporting(
  "modules/user_settings/profiles/native/profile_editor_v2/UserProfileEditorV2WishlistPage.tsx",
);

export default function UserProfileEditorV2WishlistPage(editingDisabled) {
  items = [UserStore];
  const stateFromStores = initialize.useStateFromStores(items, () => {
    currentUser = currentUser.getCurrentUser();
    let id;
    if (currentUser != null) {
      id = currentUser.id;
    }
    return id;
  });
  let tmp2 = null;
  if (null != stateFromStores) {
    const obj2 = { userId: stateFromStores, editingDisabled: editingDisabled.editingDisabled };
    tmp2 = application_id(WishlistContent, obj2);
  }
  return tmp2;
}
