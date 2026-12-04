// discord_app/modules/quests/native/QuestHomeBounties.tsx
import DispatcherDefault from "../../../Dispatcher.tsx";
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import dismissible_content from "../../../../discord_common/js/packages/protos/discord_protos/discord_users/v1/dismissible_content.tsx";
import openBountiesNuxPromoSheetDefault from "openBountiesNuxPromoSheet.tsx";
import BountiesCtaHeaderDefault from "BountiesCtaHeader.tsx";
import QuestHomeOrbShopCarouselDefault from "QuestHomeOrbShopCarousel.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";
import BountyStore from "../BountyStore.tsx";

const require = globalThis.__r;

require = fn;
const View = fn(17).View;
const ContentDismissActionType = fn(5064).ContentDismissActionType;
const jsx = fn(21).jsx;
const createStyles = fn(5218);
let closure_9 = createStyles.createStyles(() => {
  const obj = { container: { marginBottom: nativeDefault.space.PX_48 } };
  return obj;
});
const size = fn(2);
const result = size.fileFinishedImporting("modules/quests/native/QuestHomeBounties.tsx");

export default noop.memo(function QuestHomeBounties(arg0) {
  ({ orbShopProducts, obtainableOrbRewards, showOrbShopPlaceholderCarousel } = arg0);
  if (showOrbShopPlaceholderCarousel === undefined) {
    showOrbShopPlaceholderCarousel = false;
  }
  let questHomeBounties;
  questHomeBounties = questHomeBounties(9686).useQuestHomeBounties().questHomeBounties;
  const tmp3 = closure_9();
  closure_129_0 = undefined;
  closure_129_1 = undefined;
  closure_129_2 = undefined;
  if (questHomeBounties.length > 0) {
    items = [tmp(5051).DismissibleContent.BOUNTIES_NUX_PROMO_SHEET];
    let items1 = items;
  } else {
    items1 = [];
  }
  const obj = questHomeBounties(9686);
  const tmp4 = _slicedToArray(questHomeBounties(9671).useSelectedDismissibleContent(items1), 2);
  const first = tmp4[0];
  closure_129_0 = first;
  closure_129_1 = tmp6;
  closure_129_2 = noop.useRef(false);
  const items2 = [first];
  const effect = noop.useEffect(() => {
    let current = questHomeBounties !== dismissible_content.DismissibleContent.BOUNTIES_NUX_PROMO_SHEET;
    if (!current) {
      current = ref.current;
    }
    if (!current) {
      ref.current = true;
      openBountiesNuxPromoSheetDefault();
    }
  }, items2);
  const items3 = [first, tmp4[1]];
  const effect1 = noop.useEffect(() => {
    function handleHide(key) {
      if (key.key === questHomeBounties(ref[10]).PROMO_SHEET_KEY) {
        closure_1_1(constants.USER_DISMISS);
      }
    }
    if (handleHide === questHomeBounties(ref[8]).DismissibleContent.BOUNTIES_NUX_PROMO_SHEET) {
      const subscription = require("Dispatcher").subscribe("HIDE_ACTION_SHEET", handleHide);
      return () => {
        DispatcherDefault.unsubscribe("HIDE_ACTION_SHEET", handleHide);
      };
    }
  }, items3);
  const tmpResult = questHomeBounties(9671);
  const items4 = [BountyStore];
  const items5 = [questHomeBounties];
  if (0 !== questHomeBounties.length) {
    if (
      !tmpResult2.useStateFromStores(
        items4,
        () => questHomeBounties.length > 0 && questHomeBounties.every((id) => bountyCompleted.isBountyCompleted(id.id)),
        items5,
      )
    ) {
      let tmp9 = obtainableOrbRewards > 0;
      if (tmp9) {
        tmp9 =
          orbShopProducts.length >= tmp(16889).MIN_PRODUCTS_FOR_ORB_SHOP_CAROUSEL || showOrbShopPlaceholderCarousel;
        const tmp10 =
          orbShopProducts.length >= tmp(16889).MIN_PRODUCTS_FOR_ORB_SHOP_CAROUSEL || showOrbShopPlaceholderCarousel;
      }
      let tmp11 = null;
      if (tmp9) {
        const obj2 = { orbShopProducts, obtainableOrbRewards, showOrbShopPlaceholderCarousel };
        tmp11 = jsx(QuestHomeOrbShopCarouselDefault, {
          orbShopProducts,
          obtainableOrbRewards,
          showOrbShopPlaceholderCarousel,
        });
      }
      const obj3 = { style: tmp3.container, children: null };
      const obj4 = { bounties: questHomeBounties, footer: tmp11 };
      obj3.children = jsx(BountiesCtaHeaderDefault, { bounties: questHomeBounties, footer: tmp11 });
      return <View style={tmp3.container}>{null}</View>;
    }
  }
  tmpResult2 = questHomeBounties(504);
  return (
    <View style={tmp3.container}>
      {jsx(BountiesCtaHeaderDefault, { bounties: questHomeBounties, isEmptyOrCompleted: true })}
    </View>
  );
});
