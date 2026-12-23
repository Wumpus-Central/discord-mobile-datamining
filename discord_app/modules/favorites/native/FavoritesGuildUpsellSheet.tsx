// === Module 11000: FavoritesGuildUpsellSheet ===

// Module 11000 (FavoritesGuildUpsellSheet)
import router_utils from "router_utils" /* 1100 */;
import _modDef4075 from "module_4075" /* 4075 */;
import PremiumFeaturesCards from "PremiumFeaturesCards" /* 10322 */;
import openPremiumModalDefault from "openPremiumModal" /* 10446 */;
import useTrackFavoritesGuildUpsellModalOpenedDefault from "useTrackFavoritesGuildUpsellModalOpened" /* 11001 */;
import FavoritesGuildAnalytics from "FavoritesGuildAnalytics" /* 11008 */;
import noop from "module_19" /* 19 */;

require = fn;
const MAX_FAVORITE_CHANNELS = fn(5595).MAX_FAVORITE_CHANNELS;
const FAVORITES = fn(1071).FAVORITES;
const jsxProd = fn(21);
({ jsx: closure_6, jsxs: metroImportDefault } = jsxProd);
const size = fn(2);
let result = size.fileFinishedImporting("modules/favorites/native/FavoritesGuildUpsellSheet.tsx");

export default function FavoritesGuildUpsellSheet(limit) {
  let FREE_FAVORITE_LIMIT = limit.limit;
  if (FREE_FAVORITE_LIMIT === undefined) {
    FREE_FAVORITE_LIMIT = analyticsLocations(10998).FREE_FAVORITE_LIMIT;
  }
  analyticsLocations = useTrackFavoritesGuildUpsellModalOpenedDefault().analyticsLocations;
  importDefault = noop.useCallback(() => {
    closure_1(5832).hideActionSheet(analyticsLocations(10999).FAVORITES_UPSELL_SHEET_KEY);
  }, []);
  let obj = { title: null, description: null, illustration: null, actions: null };
  const intl = analyticsLocations(1114).intl;
  obj.title = intl.string(_modDef4075.hINqUs);
  const intl2 = analyticsLocations(1114).intl;
  obj.description = intl2.formatToPlainString(_modDef4075.D7S0Zo, { count: FREE_FAVORITE_LIMIT, maxCount: MAX_FAVORITE_CHANNELS });
  obj.illustration = closure_6(analyticsLocations(11004).FavoritesSpotIllustration, {});
  const obj3 = { children: null };
  const obj4 = { size: "lg", variant: "primary", text: null, onPress: null };
  const intl3 = analyticsLocations(1114).intl;
  obj4.text = intl3.string(analyticsLocations(1114).t.pj0XBN);
  obj4.onPress = function onPress() {
    closure_1();
    const obj = { analyticsLocations, premiumFeatureCardOrder: PremiumFeaturesCards.PremiumFeatureCardOrder.TIER_2_LEADING };
    openPremiumModalDefault(obj);
  };
  items = [closure_6(analyticsLocations(5937).Button, obj4), ];
  const obj5 = { size: "lg", variant: "secondary", text: null, onPress: null };
  const intl4 = analyticsLocations(1114).intl;
  obj5.text = intl4.string(_modDef4075.PprSsy);
  obj5.onPress = function onPress() {
    closure_1();
    const result = FavoritesGuildAnalytics.setNextFavoritesGuildViewSource("upsell_modal");
    router_utils.transitionToGuild(FAVORITES);
  };
  items[1] = closure_6(analyticsLocations(5937).Button, obj5);
  obj3.children = items;
  obj.actions = closure_7(analyticsLocations(6255).ButtonGroup, obj3);
  return closure_6(analyticsLocations(11002).PromoSheet, obj);
};