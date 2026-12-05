// discord_app/modules/virtual_currency/native/orb_wallet/OrbWalletOrbsArcadeCampaign.tsx
import initialize from "../../../../../discord_common/js/packages/flux/index.tsx";
import dismissible_content from "../../../../../discord_common/js/packages/protos/discord_protos/discord_users/v1/dismissible_content.tsx";
import DismissibleContentAvailability from "../../../dismissible_content/DismissibleContentAvailability.tsx";
import OrbsArcadeExperiment2 from "../../../orbs_arcade/experiments/OrbsArcadeExperiment.tsx";
import OrbsHoldoutExperiment2 from "../../../quests/experiments/OrbsHoldoutExperiment.tsx";
import UserSettingsProtoStore from "../../../user_settings/UserSettingsProtoStore.tsx";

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
    return obj.canShowScopedDismissibleContent(
      {
        kind: "single_use",
        content: dismissible_content.DismissibleContent.ORB_WALLET_ORBS_ARCADE_CTA_CARD_MOBILE,
        scope: {},
      },
      { dismissedContents },
      settings.hasLoaded(constants.PRELOADED_USER_SETTINGS),
    );
  });
  const OrbsArcadeExperiment = OrbsArcadeExperiment2.OrbsArcadeExperiment;
  const OrbsHoldoutExperiment = OrbsHoldoutExperiment2.OrbsHoldoutExperiment;
  if (stateFromStores) {
    stateFromStores = !OrbsHoldoutExperiment.useConfig(obj3, { autoTrackExposure: stateFromStores }).enabled;
  }
  return stateFromStores;
}
