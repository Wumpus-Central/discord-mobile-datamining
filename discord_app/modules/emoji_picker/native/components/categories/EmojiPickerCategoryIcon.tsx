// === Module 11150: EmojiPickerCategoryIcon ===

// Module 11150 (EmojiPickerCategoryIcon)
import ClockIcon from "ClockIcon" /* 5977 */;
import GameControllerIcon from "GameControllerIcon" /* 7914 */;
import NitroWheelIcon from "NitroWheelIcon" /* 8748 */;
import HeartIcon from "HeartIcon" /* 8770 */;
import TrophyIcon from "TrophyIcon" /* 9435 */;
import ReactionIcon from "ReactionIcon" /* 9512 */;
import StarIcon from "StarIcon" /* 9873 */;
import LightbulbIcon from "LightbulbIcon" /* 11151 */;
import NatureIcon from "NatureIcon" /* 11153 */;
import FoodIcon from "FoodIcon" /* 11155 */;
import BicycleIcon from "BicycleIcon" /* 11157 */;
import ObjectIcon from "ObjectIcon" /* 11159 */;
import FlagIcon from "FlagIcon" /* 11161 */;
import noop from "module_19" /* 19 */;

require = fn;
const EmojiCategories = fn(6118).EmojiCategories;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/emoji_picker/native/components/categories/EmojiPickerCategoryIcon.tsx");

export default noop.memo(function EmojiPickerCategoryIcon(id) {
  id = id.id;
  if (EmojiCategories.TOP_GUILD_EMOJI === id) {
    return jsx(TrophyIcon.TrophyIcon, {});
  } else if (EmojiCategories.FAVORITES === id) {
    return jsx(StarIcon.StarIcon, {});
  } else if (EmojiCategories.RECENT === id) {
    return jsx(ClockIcon.ClockIcon, {});
  } else if (EmojiCategories.SUGGESTED === id) {
    return jsx(LightbulbIcon.LightbulbIcon, {});
  } else if (EmojiCategories.PEOPLE === id) {
    return jsx(ReactionIcon.ReactionIcon, {});
  } else if (EmojiCategories.NATURE === id) {
    return jsx(NatureIcon.NatureIcon, {});
  } else if (EmojiCategories.FOOD === id) {
    return jsx(FoodIcon.FoodIcon, {});
  } else if (EmojiCategories.ACTIVITY === id) {
    return jsx(GameControllerIcon.GameControllerIcon, {});
  } else if (EmojiCategories.TRAVEL === id) {
    return jsx(BicycleIcon.BicycleIcon, {});
  } else if (EmojiCategories.OBJECTS === id) {
    return jsx(ObjectIcon.ObjectIcon, {});
  } else if (EmojiCategories.SYMBOLS === id) {
    return jsx(HeartIcon.HeartIcon, {});
  } else if (EmojiCategories.FLAGS === id) {
    return jsx(FlagIcon.FlagIcon, {});
  } else {
    if (EmojiCategories.CUSTOM !== id) {
      const PREMIUM_UPSELL = EmojiCategories.PREMIUM_UPSELL;
    }
    return jsx(NitroWheelIcon.NitroWheelIcon, {});
  }
});