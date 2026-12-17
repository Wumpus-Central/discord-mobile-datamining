// discord_app/modules/game_organizations/channelLinkChoiceOptions.tsx
import sanitizeGuildTextChannelNameDefault from "../channel/sanitizeGuildTextChannelName.tsx";
import GameOrganizationsConstants from "GameOrganizationsConstants.tsx";
import size from "../../../_runtime/metro/00002__.js";

const constants = GameOrganizationsConstants.GameOrganizationChannelLinkType;
const _new = "new";
const result = size.fileFinishedImporting("modules/game_organizations/channelLinkChoiceOptions.tsx");

export const NEW_CHANNEL_OPTION_VALUE = "new";
export function getNewChannelLinkChoice(arg0) {
  return { type: constants.NEW, new_channel_name: sanitizeGuildTextChannelNameDefault(arg0) };
}
export function getChannelLinkChoiceForOption(existing_channel_id, name) {
  if (existing_channel_id === _new) {
    const obj2 = { type: constants.NEW, new_channel_name: sanitizeGuildTextChannelNameDefault(name) };
    let obj = obj2;
  } else {
    obj = { type: constants.EXISTING, existing_channel_id };
  }
  return obj;
}
export function getChannelLinkOptionValue(choice) {
  let type;
  if (choice != null) {
    type = choice.type;
  }
  if (type === constants.NEW) {
    let existing_channel_id = _new;
  } else {
    let type1;
    if (choice != null) {
      type1 = choice.type;
    }
    if (type1 === tmp2.EXISTING) {
      existing_channel_id = choice.existing_channel_id;
    }
  }
  return existing_channel_id;
}
