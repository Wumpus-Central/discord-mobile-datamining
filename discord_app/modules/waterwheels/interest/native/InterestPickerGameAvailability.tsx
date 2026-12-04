// discord_app/modules/waterwheels/interest/native/InterestPickerGameAvailability.tsx
import utils from "../../../content_classification/utils.tsx";
import size from "../../../../../_runtime/metro/00002__.js";

const result = size.fileFinishedImporting("modules/waterwheels/interest/native/InterestPickerGameAvailability.tsx");

export function isInterestPickerGameAvailable(game) {
  let tmp = null != game;
  if (tmp) {
    tmp = !utils.isAgeRestrictedContentClassification(game.contentClassification);
  }
  return tmp;
}
