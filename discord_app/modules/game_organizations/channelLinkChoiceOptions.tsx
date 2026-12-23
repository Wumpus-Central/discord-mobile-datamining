// === Module 21131: channelLinkChoiceOptions ===

// Module 21131 (channelLinkChoiceOptions)
import sanitizeGuildTextChannelNameDefault from "sanitizeGuildTextChannelName" /* 6050 */;
import GameOrganizationsConstants from "GameOrganizationsConstants" /* 21115 */;
import size from "module_2" /* 2 */;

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