// === Module 16964: QuestHomeBounties ===

// Module 16964 (QuestHomeBounties)
import DispatcherDefault from "Dispatcher" /* 572 */;
import nativeDefault from "native" /* 575 */;
import dismissible_content from "dismissible_content" /* 5019 */;
import openBountiesNuxPromoSheetDefault from "openBountiesNuxPromoSheet" /* 16965 */;
import BountiesCtaHeaderDefault from "BountiesCtaHeader" /* 16978 */;
import QuestHomeOrbShopCarouselDefault from "QuestHomeOrbShopCarousel" /* 16983 */;
import _slicedToArray from "module_32" /* 32 */;
import noop from "module_19" /* 19 */;
import BountyStore from "BountyStore" /* 9660 */;

const require = globalThis.__r;

require = fn;
const View = fn(17).View;
const ContentDismissActionType = fn(5032).ContentDismissActionType;
const jsx = fn(21).jsx;
const createStyles = fn(5186);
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
  questHomeBounties = questHomeBounties(9658).useQuestHomeBounties().questHomeBounties;
  const tmp3 = closure_9();
  closure_129_0 = undefined;
  closure_129_1 = undefined;
  closure_129_2 = undefined;
  if (questHomeBounties.length > 0) {
    items = [tmp(5019).DismissibleContent.BOUNTIES_NUX_PROMO_SHEET];
    let items1 = items;
  } else {
    items1 = [];
  }
  const obj = questHomeBounties(9658);
  const tmp4 = _slicedToArray(questHomeBounties(9643).useSelectedDismissibleContent(items1), 2);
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
  const tmpResult = questHomeBounties(9643);
  const items4 = [BountyStore];
  const items5 = [questHomeBounties];
  if (0 !== questHomeBounties.length) {
    if (!tmpResult2.useStateFromStores(items4, () => questHomeBounties.length > 0 && questHomeBounties.every((id) => bountyCompleted.isBountyCompleted(id.id)), items5)) {
      let tmp9 = obtainableOrbRewards > 0;
      if (tmp9) {
        tmp9 = orbShopProducts.length >= tmp(16971).MIN_PRODUCTS_FOR_ORB_SHOP_CAROUSEL || showOrbShopPlaceholderCarousel;
        const tmp10 = orbShopProducts.length >= tmp(16971).MIN_PRODUCTS_FOR_ORB_SHOP_CAROUSEL || showOrbShopPlaceholderCarousel;
      }
      let tmp11 = null;
      if (tmp9) {
        const obj2 = { orbShopProducts, obtainableOrbRewards, showOrbShopPlaceholderCarousel };
        tmp11 = jsx(QuestHomeOrbShopCarouselDefault, { orbShopProducts, obtainableOrbRewards, showOrbShopPlaceholderCarousel });
      }
      const obj3 = { style: tmp3.container, children: null };
      const obj4 = { bounties: questHomeBounties, footer: tmp11 };
      obj3.children = jsx(BountiesCtaHeaderDefault, { bounties: questHomeBounties, footer: tmp11 });
      return <View style={tmp3.container}>{null}</View>;
    }
  }
  tmpResult2 = questHomeBounties(504);
  return <View style={tmp3.container}>{jsx(BountiesCtaHeaderDefault, { bounties: questHomeBounties, isEmptyOrCompleted: true })}</View>;
});