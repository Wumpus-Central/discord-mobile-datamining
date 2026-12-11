// discord_app/modules/collectibles/native/CollectiblesShopEntryButton.tsx
import YouScreenNavIconDefault from "../../main_tabs_v2/native/tabs/you/YouScreenNavIcon.tsx";
import MobileShopButtonCoachmarkDefault from "MobileShopButtonCoachmark.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";
import CollectiblesMarketingsStore from "../CollectiblesMarketingsStore.tsx";

const require = fn;
function CoachmarkVariant(shopButtonRef) {
  ({ marketing, navigateToShop } = shopButtonRef);
  shopButtonRef = shopButtonRef.shopButtonRef;
  const tmp = _slicedToArray(
    navigateToShop(9714).useSelectedVersionedDismissibleContent(
      navigateToShop(5074).DismissibleContent.COLLECTIBLES_SHOP_ENTRY_MARKETING,
      marketing.version,
      undefined,
      true,
    ),
    2,
  );
  importDefault = tmp2;
  const tmp3 = tmp[0] === navigateToShop(5074).DismissibleContent.COLLECTIBLES_SHOP_ENTRY_MARKETING;
  dependencyMap = tmp3;
  const obj2 = { children: null };
  const obj3 = { ref: shopButtonRef, IconComponent: null, accessibilityLabel: null, onPress: null, showRedDot: null };
  const obj = navigateToShop(9714);
  obj3.IconComponent = navigateToShop(13121).ShopIcon;
  const intl = navigateToShop(1113).intl;
  obj3.accessibilityLabel = intl.string(navigateToShop(1113).t.pWG4ze);
  obj3.onPress = function onPress() {
    if (closure_2) {
      closure_1(ContentDismissActionType.TAKE_ACTION);
    }
    navigateToShop();
  };
  obj3.showRedDot = tmp3;
  items = [
    closure_6(YouScreenNavIconDefault, obj3),
    closure_6(MobileShopButtonCoachmarkDefault, {
      marketing,
      shopButtonRef,
      navigateToShop,
      visible: tmp3,
      onDismiss: tmp[1],
    }),
  ];
  obj2.children = items;
  return closure_8(closure_7, obj2);
}
const ContentDismissActionType = fn(5088).ContentDismissActionType;
const jsxProd = fn(21);
({ jsx: closure_6, Fragment: metroImportDefault, jsxs: closure_8 } = jsxProd);
const size = fn(2);
const result = size.fileFinishedImporting("modules/collectibles/native/CollectiblesShopEntryButton.tsx");

export default function CollectiblesShopEntryButton(navigateToShop) {
  navigateToShop = navigateToShop.navigateToShop;
  const shopButtonRef = navigateToShop.shopButtonRef;
  items = [CollectiblesMarketingsStore];
  const stateFromStores = navigateToShop(563).useStateFromStores(items, () =>
    marketingBySurface.getMarketingBySurface(navigateToShop(14637).CollectiblesMarketingSurface.MOBILE_SHOP_BUTTON),
  );
  let tmp4 = null != stateFromStores;
  if (tmp4) {
    tmp4 = "dismissibleContent" in stateFromStores;
  }
  if (tmp4) {
    tmp4 = stateFromStores.dismissibleContent === tmp(5074).DismissibleContent.COLLECTIBLES_SHOP_ENTRY_MARKETING;
  }
  let type;
  if (stateFromStores != null) {
    type = stateFromStores.type;
  }
  if (type === navigateToShop(8369).CollectiblesMarketingType.COACHMARK) {
    const obj2 = { marketing: stateFromStores, navigateToShop, shopButtonRef };
    return closure_6(CoachmarkVariant, obj2);
  } else {
    function content(openReplyActionSheet) {
      const visibleContent = openReplyActionSheet.visibleContent;
      const markAsDismissed = openReplyActionSheet.markAsDismissed;
      const obj = {
        ref: markAsDismissed,
        IconComponent: navigateToShop(13121).ShopIcon,
        accessibilityLabel: null,
        onPress: null,
        showRedDot: null,
      };
      const intl = navigateToShop(1113).intl;
      obj.accessibilityLabel = intl.string(navigateToShop(1113).t.pWG4ze);
      obj.onPress = function onPress() {
        navigateToShop();
        if (null != visibleContent) {
          markAsDismissed(ContentDismissActionType.PRIMARY);
        }
      };
      obj.showRedDot = null != visibleContent;
      return closure_1_6(shopButtonRef(14613), obj);
    }
    if (tmp4) {
      let type1;
      if (stateFromStores != null) {
        type1 = stateFromStores.type;
      }
      let prop = null;
      if (type1 === tmp(8369).CollectiblesMarketingType.BADGE) {
        prop = tmp(5074).DismissibleContent.COLLECTIBLES_SHOP_ENTRY_MARKETING;
      }
      const obj3 = { contentType: prop, latestVersion: null, children: null };
      let num;
      if (stateFromStores != null) {
        num = stateFromStores.version;
      }
      if (num == null) {
        num = 0;
      }
      obj3.latestVersion = num;
      obj3.children = content;
      let tmp15Result = closure_6(tmp(11461).SelectedVersionedDismissibleContent, obj3);
    } else {
      let type2;
      if (stateFromStores != null) {
        type2 = stateFromStores.type;
      }
      if (type2 === tmp(8369).CollectiblesMarketingType.BADGE) {
        let dismissibleContent;
        if (stateFromStores != null) {
          dismissibleContent = stateFromStores.dismissibleContent;
        }
        if (null != dismissibleContent) {
          const items1 = [stateFromStores.dismissibleContent];
          let items2 = items1;
        }
        const obj4 = { contentTypes: items2, children: content };
        tmp15Result = closure_6(tmp7, obj4);
      }
      items2 = [];
      tmp7 = shopButtonRef(11461);
    }
    return tmp15Result;
  }
  let obj = navigateToShop(563);
}
