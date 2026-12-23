// discord_app/modules/guild_dismissible_content/GuildDismissibleContentUtils.tsx
import AnalyticsUtilsDefault from "../../utils/AnalyticsUtils.tsx";
import Uint8ArrayUtils from "../../utils/Uint8ArrayUtils.tsx";
import UserSettingsProtoStore from "../user_settings/UserSettingsProtoStore.tsx";

const require = globalThis.__r;

require = fn;
const AnalyticEvents = fn(1071).AnalyticEvents;
const ContentDismissActionType = fn(5245).ContentDismissActionType;
const UserSettingsDelay = fn(1081).UserSettingsDelay;
const size = fn(2);
let result = size.fileFinishedImporting("modules/guild_dismissible_content/GuildDismissibleContentUtils.tsx");

export function isContentDismissed(GUILD_POWERUP_CHOICE_SKU_PURCHASE_COACHMARK, arg1) {
  const dismissedGuildContent = UserSettingsProtoStore.getDismissedGuildContent(arg1);
  let hasBitResult = null != dismissedGuildContent;
  if (hasBitResult) {
    hasBitResult = Uint8ArrayUtils.hasBit(dismissedGuildContent, GUILD_POWERUP_CHOICE_SKU_PURCHASE_COACHMARK);
  }
  return hasBitResult;
}
export function useIsContentDismissed(arg0, arg1) {
  _require = arg0;
  closure_1 = arg1;
  items = [UserSettingsProtoStore];
  return require("initialize").useStateFromStores(items, () => {
    const dismissedGuildContent = UserSettingsProtoStore.getDismissedGuildContent(closure_1);
    let hasBitResult = null != dismissedGuildContent;
    if (hasBitResult) {
      hasBitResult = Uint8ArrayUtils.hasBit(dismissedGuildContent, closure_0);
    }
    return hasBitResult;
  });
}
export function markContentAsDismissed(GUILD_POWERUP_CHOICE_SKU_PURCHASE_COACHMARK, guildId, arg2, AUTO_DISMISS) {
  _require = true;
  importDefault = GUILD_POWERUP_CHOICE_SKU_PURCHASE_COACHMARK;
  dependencyMap = guildId;
  const result = require("UserSettingsProtoActionCreators").updateUserGuildSettings(
    guildId,
    (dismissedGuildContent) => {
      dismissedGuildContent = UserSettingsProtoStore.getDismissedGuildContent(closure_2);
      let hasBitResult = null != dismissedGuildContent;
      if (hasBitResult) {
        hasBitResult = Uint8ArrayUtils.hasBit(dismissedGuildContent, closure_1);
      }
      if (!c0) {
        const tmp9 = Uint8ArrayUtils;
        dismissedGuildContent.dismissedGuildContent = c0
          ? tmp9.addBit
          : tmp9.removeBit(dismissedGuildContent.dismissedGuildContent, closure_1);
      }
      return false;
    },
    UserSettingsDelay.INFREQUENT_USER_ACTION,
  );
  if (arg2) {
    let UNKNOWN = AUTO_DISMISS;
    const obj3 = {
      type: tmp(5234).DismissibleGuildContent[GUILD_POWERUP_CHOICE_SKU_PURCHASE_COACHMARK],
      guild_id: guildId,
      action: null,
    };
    if (AUTO_DISMISS == null) {
      UNKNOWN = ContentDismissActionType.UNKNOWN;
    }
    obj3.action = UNKNOWN;
    AnalyticsUtilsDefault.track(AnalyticEvents.DISMISSIBLE_CONTENT_DISMISSED, obj3);
  }
  const obj = require("UserSettingsProtoActionCreators");
  tmp = _require;
}
export function unmarkContentAsDismissed(dc, guildId) {
  _require = false;
  closure_1 = dc;
  dependencyMap = guildId;
  const result = require("UserSettingsProtoActionCreators").updateUserGuildSettings(
    guildId,
    (dismissedGuildContent) => {
      dismissedGuildContent = UserSettingsProtoStore.getDismissedGuildContent(closure_2);
      let hasBitResult = null != dismissedGuildContent;
      if (hasBitResult) {
        hasBitResult = Uint8ArrayUtils.hasBit(dismissedGuildContent, closure_1);
      }
      if (!c0) {
        const tmp9 = Uint8ArrayUtils;
        dismissedGuildContent.dismissedGuildContent = c0
          ? tmp9.addBit
          : tmp9.removeBit(dismissedGuildContent.dismissedGuildContent, closure_1);
      }
      return false;
    },
    UserSettingsDelay.FREQUENT_USER_ACTION,
  );
}
