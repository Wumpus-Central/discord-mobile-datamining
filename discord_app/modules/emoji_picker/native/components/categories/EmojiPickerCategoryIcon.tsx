// === Module 11093: EmojiPickerCategoryIcon ===

// Module 11093 (EmojiPickerCategoryIcon)
import ClockIcon from "ClockIcon" /* 5929 */;
import GameControllerIcon from "GameControllerIcon" /* 7864 */;
import NitroWheelIcon from "NitroWheelIcon" /* 8696 */;
import HeartIcon from "HeartIcon" /* 8718 */;
import TrophyIcon from "TrophyIcon" /* 9383 */;
import ReactionIcon from "ReactionIcon" /* 9460 */;
import StarIcon from "StarIcon" /* 9822 */;
import LightbulbIcon from "LightbulbIcon" /* 11094 */;
import NatureIcon from "NatureIcon" /* 11096 */;
import FoodIcon from "FoodIcon" /* 11098 */;
import BicycleIcon from "BicycleIcon" /* 11100 */;
import ObjectIcon from "ObjectIcon" /* 11102 */;
import FlagIcon from "FlagIcon" /* 11104 */;
import noop from "module_19" /* 19 */;

require = fn;
const EmojiCategories = fn(6070).EmojiCategories;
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