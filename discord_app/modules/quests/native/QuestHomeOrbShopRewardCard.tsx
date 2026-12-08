// discord_app/modules/quests/native/QuestHomeOrbShopRewardCard.tsx
import initialize from "../../../../discord_common/js/packages/flux/index.tsx";
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import CollectiblesProductUtils from "../../collectibles/utils/CollectiblesProductUtils.tsx";
import CollectiblesShopCardV2 from "../../collectibles/native/CollectiblesShopCardV2.tsx";
import getProductName from "../../collectibles/utils/getProductName.tsx";
import noop from "../../../../_runtime/metro/00019__.js";
import UserStore from "../../../stores/UserStore.tsx";

require = fn;
get_ActivityIndicator = fn(17);
({ View: closure_4, StyleSheet } = get_ActivityIndicator);
const jsxProd = fn(21);
({ jsx: closure_6, Fragment: metroImportDefault, jsxs: closure_8 } = jsxProd);
const createStyles = fn(5189);
let obj2 = {
  card: {
    overflow: "hidden",
    backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW,
    borderWidth: 1,
    borderColor: nativeDefault.colors.BORDER_SUBTLE,
    borderRadius: nativeDefault.radii.sm,
    position: "relative",
  },
  assetTile: null,
};
const merged = Object.assign(StyleSheet.absoluteFillObject);
obj2.assetTile = {};
let closure_9 = createStyles.createStyles(obj2);
let size = fn(2);
const result = size.fileFinishedImporting("modules/quests/native/QuestHomeOrbShopRewardCard.tsx");

export default function QuestHomeOrbShopRewardCard(product) {
  product = product.product;
  require = product;
  let COLLECTIBLES_SHOP_CARD_WIDTH = product.cardWidth;
  if (COLLECTIBLES_SHOP_CARD_WIDTH === undefined) {
    COLLECTIBLES_SHOP_CARD_WIDTH = CollectiblesShopCardV2.COLLECTIBLES_SHOP_CARD_WIDTH;
  }
  let COLLECTIBLES_SHOP_CARD_HEIGHT = product.cardHeight;
  if (COLLECTIBLES_SHOP_CARD_HEIGHT === undefined) {
    COLLECTIBLES_SHOP_CARD_HEIGHT = CollectiblesShopCardV2.COLLECTIBLES_SHOP_CARD_HEIGHT;
  }
  const tmp5 = closure_9();
  items = [UserStore];
  const stateFromStores = initialize.useStateFromStores(items, () =>
    stateFromStores(dependencyMap[8]).canUseShopDiscounts(currentUser.getCurrentUser()),
  );
  const items1 = [product, stateFromStores];
  const memo = noop.useMemo(
    () => CollectiblesProductUtils.getProductOrbPrice({ product, hasShopDiscount: stateFromStores }),
    items1,
  );
  getProductName;
  if (null == memo) {
    return null;
  } else {
    const items2 = [tmp5.card];
    const size = { width: COLLECTIBLES_SHOP_CARD_WIDTH, height: COLLECTIBLES_SHOP_CARD_HEIGHT };
    items2[1] = size;
    const obj2 = { children: null };
    const obj3 = { style: tmp5.assetTile, children: null };
    const obj4 = { product, cardWidth: COLLECTIBLES_SHOP_CARD_WIDTH, cardHeight: COLLECTIBLES_SHOP_CARD_HEIGHT };
    obj3.children = closure_6(stateFromStores(17048), obj4);
    const items3 = [closure_6(closure_4, obj3)];
    const obj5 = { product, collectibleProductState: null, hidePrice: true };
    items3[1] = closure_6(stateFromStores(9483), obj5);
    obj2.children = items3;
    const obj6 = {
      style: items2,
      accessible: true,
      accessibilityRole: "text",
      accessibilityLabel: tmp10,
      children: closure_8(closure_7, obj2),
    };
    return closure_6(closure_4, obj6);
  }
}
