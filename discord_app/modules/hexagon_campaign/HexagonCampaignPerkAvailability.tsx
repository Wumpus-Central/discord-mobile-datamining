// discord_app/modules/hexagon_campaign/HexagonCampaignPerkAvailability.tsx
import initialize from "../../../discord_common/js/packages/flux/index.tsx";
import HexagonCampaignUtils from "HexagonCampaignUtils.tsx";
import HexagonCampaignExperiment from "HexagonCampaignExperiment.tsx";
import UserStore from "../../stores/UserStore.tsx";

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/hexagon_campaign/HexagonCampaignPerkAvailability.tsx");

export function useHexagonCampaignPerkAvailability(DISPLAY_NAME_STYLE, HexagonCampaignAppIconSection) {
  const isHexagonCampaignEnabled = HexagonCampaignExperiment.useIsHexagonCampaignEnabled(HexagonCampaignAppIconSection);
  items = [UserStore];
  const stateFromStores = initialize.useStateFromStores(items, () => {
    currentUser = currentUser.getCurrentUser();
    let premiumType;
    if (currentUser != null) {
      premiumType = currentUser.premiumType;
    }
    return premiumType;
  });
  return HexagonCampaignUtils.getHexagonCampaignPerkAvailability({
    perk: DISPLAY_NAME_STYLE,
    premiumType: stateFromStores,
    isCampaignEnabled: isHexagonCampaignEnabled,
  });
}
export function useHexagonCampaignPerkAvailabilityIgnoringExperiment(perk) {
  items = [UserStore];
  const stateFromStores = initialize.useStateFromStores(items, () => {
    currentUser = currentUser.getCurrentUser();
    let premiumType;
    if (currentUser != null) {
      premiumType = currentUser.premiumType;
    }
    return premiumType;
  });
  return HexagonCampaignUtils.getHexagonCampaignPerkAvailability({
    perk,
    premiumType: stateFromStores,
    isCampaignEnabled: true,
  });
}
export function getHexagonCampaignPerkAvailabilityForCurrentUser(CLIENT_THEME, MobileThemesUtils) {
  const obj2 = { perk: CLIENT_THEME, premiumType: null, isCampaignEnabled: null };
  const currentUser = UserStore.getCurrentUser();
  let premiumType;
  if (currentUser != null) {
    premiumType = currentUser.premiumType;
  }
  obj2.premiumType = premiumType;
  const obj = HexagonCampaignUtils;
  obj2.isCampaignEnabled = HexagonCampaignExperiment.getIsHexagonCampaignEnabled(MobileThemesUtils);
  return obj.getHexagonCampaignPerkAvailability(obj2);
}
export function isHexagonCampaignPerkExpiredForCurrentUser(CLIENT_THEME, arg1) {
  const currentUser = UserStore.getCurrentUser();
  let premiumType;
  if (currentUser != null) {
    premiumType = currentUser.premiumType;
  }
  return HexagonCampaignUtils.isHexagonCampaignPerkExpired(CLIENT_THEME, premiumType, arg1);
}
