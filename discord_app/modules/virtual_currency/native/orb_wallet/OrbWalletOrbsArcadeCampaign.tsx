// === Module 16888: OrbWalletOrbsArcadeCampaign ===

// Module 16888 (OrbWalletOrbsArcadeCampaign)
import initialize from "initialize" /* 504 */;
import dismissible_content from "dismissible_content" /* 5019 */;
import DismissibleContentAvailability from "DismissibleContentAvailability" /* 9647 */;
import OrbsArcadeExperiment2 from "OrbsArcadeExperiment" /* 16889 */;
import OrbsHoldoutExperiment2 from "OrbsHoldoutExperiment" /* 16890 */;
import UserSettingsProtoStore from "UserSettingsProtoStore" /* 1233 */;

require = fn;
const UserSettingsTypes = fn(1081).UserSettingsTypes;
const MobileOrbWallet = "MobileOrbWallet";
const size = fn(2);
const result = size.fileFinishedImporting("modules/virtual_currency/native/orb_wallet/OrbWalletOrbsArcadeCampaign.tsx");

export function useCanShowOrbsArcadeCard() {
  items = [UserSettingsProtoStore];
  let stateFromStores = initialize.useStateFromStores(items, () => {
    const obj = DismissibleContentAvailability;
    const userContent = settings.settings.userContent;
    let dismissedContents;
    if (userContent != null) {
      dismissedContents = userContent.dismissedContents;
    }
    return obj.canShowScopedDismissibleContent({ kind: "single_use", content: dismissible_content.DismissibleContent.ORB_WALLET_ORBS_ARCADE_CTA_CARD_MOBILE, scope: {} }, { dismissedContents }, settings.hasLoaded(constants.PRELOADED_USER_SETTINGS));
  });
  const OrbsArcadeExperiment = OrbsArcadeExperiment2.OrbsArcadeExperiment;
  const OrbsHoldoutExperiment = OrbsHoldoutExperiment2.OrbsHoldoutExperiment;
  if (stateFromStores) {
    stateFromStores = !OrbsHoldoutExperiment.useConfig(obj3, { autoTrackExposure: stateFromStores }).enabled;
  }
  return stateFromStores;
}