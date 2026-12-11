// discord_app/modules/soundboard/searchSounds.tsx
import debounceDefault from "../../../_runtime/00551_debounce.js";
import AnalyticsUtilsDefault from "../../utils/AnalyticsUtils.tsx";
import UnicodeEmojisDefault from "../emojis/UnicodeEmojis.tsx";
import fuzzysearchDefault from "../../../_runtime/06628_fuzzysearch.js";
import NitroPremiumSoundUtils from "NitroPremiumSoundUtils.tsx";
import ExpressionPickerSession from "../expression_picker/ExpressionPickerSession.tsx";
import SoundboardUtils from "SoundboardUtils.tsx";
import EmojiStore from "../emojis/EmojiStore.tsx";

require = fn;
function trackSearchStart(location_stack, channel_id) {
  const obj2 = {};
  const obj = AnalyticsUtilsDefault;
  const merged = Object.assign(ExpressionPickerSession.getSearchSessionPayload());
  obj2.channel_id = channel_id;
  obj2.search_type = constants2.SOUNDBOARD;
  obj2.location_stack = location_stack;
  obj.track(constants.SEARCH_STARTED, obj2);
}
function trackSearchResultViewed(arg0, location_stack, channel_id, query) {
  const obj2 = {};
  const obj = AnalyticsUtilsDefault;
  const merged = Object.assign(ExpressionPickerSession.getSearchSessionPayload());
  obj2.search_type = constants2.SOUNDBOARD;
  obj2.channel_id = channel_id;
  obj2.query = query;
  obj2.total_results = arg0.length;
  obj2.location_stack = location_stack;
  obj.track(constants.SEARCH_RESULT_VIEWED, obj2);
}
const Constants = fn(1071);
({ AnalyticEvents: closure_4, SearchTypes: hasOwnProperty } = Constants);
let closure_6 = debounceDefault(trackSearchStart, 350);
let closure_7 = debounceDefault(trackSearchResultViewed, 350);
const size = fn(2);
let result = size.fileFinishedImporting("modules/soundboard/searchSounds.tsx");

export { trackSearchStart };
export { trackSearchResultViewed };
export function rankSounds(arg0, arr, arg2, arg3) {
  closure_0 = arg0;
  closure_1 = arg2;
  closure_2 = arg3;
  closure_3 = arr.reduce((acc, emojiId) => {
    const toLocaleLowerCaseResult = closure_0.toLocaleLowerCase();
    closure_0 = toLocaleLowerCaseResult;
    const soundboardSoundName = NitroPremiumSoundUtils.getSoundboardSoundName(emojiId);
    const toLocaleLowerCaseResult1 = soundboardSoundName.toLocaleLowerCase();
    let customEmojiById = null;
    if (null != emojiId.emojiId) {
      customEmojiById = EmojiStore.getCustomEmojiById(emojiId.emojiId);
    }
    let result = null;
    if (null != emojiId.emojiName) {
      result = UnicodeEmojisDefault.convertSurrogateToName(emojiId.emojiName, false);
    }
    let byName = null;
    if (null != result) {
      byName = UnicodeEmojisDefault.getByName(result);
    }
    if (null != customEmojiById) {
      items = [customEmojiById.name];
      let names = items;
    } else {
      names = undefined;
      if (byName != null) {
        names = byName.names;
      }
      if (names == null) {
        names = [];
      }
    }
    let num = 0;
    if (toLocaleLowerCaseResult === toLocaleLowerCaseResult1) {
      num = 8;
    }
    let sum = num;
    if (names.includes(toLocaleLowerCaseResult)) {
      sum = num + 7;
    }
    let sum1 = sum;
    if (toLocaleLowerCaseResult1.startsWith(toLocaleLowerCaseResult)) {
      sum1 = sum + 6;
    }
    let sum2 = sum1;
    if (names.some((item) => item.startsWith(toLocaleLowerCaseResult))) {
      sum2 = sum1 + 5;
    }
    let sum3 = sum2;
    if (toLocaleLowerCaseResult1.endsWith(toLocaleLowerCaseResult)) {
      sum3 = sum2 + 4;
    }
    let sum4 = sum3;
    if (names.some((item) => item.endsWith(toLocaleLowerCaseResult))) {
      sum4 = sum3 + 3;
    }
    let sum5 = sum4;
    if (fuzzysearchDefault(toLocaleLowerCaseResult, toLocaleLowerCaseResult1)) {
      sum5 = sum4 + 2;
    }
    let sum6 = sum5;
    if (names.some((item) => closure_1(closure_2[7])(toLocaleLowerCaseResult, item))) {
      sum6 = sum5 + 1;
    }
    let result1 = sum6 > 0;
    if (0 < sum6) {
      result1 = SoundboardUtils.canUseSoundboardSound(closure_1, emojiId, closure_2);
      const tmp4Result = SoundboardUtils;
    }
    let sum7 = sum6;
    if (result1) {
      sum7 = sum6 + 100;
    }
    acc[emojiId.soundId] = sum7;
    return acc;
  }, {});
  const found = arr.filter((item) => dependencyMap[item.soundId] > 0);
  return found.sort((arg0, arg1) => dependencyMap[arg1.soundId] - dependencyMap[arg0.soundId]);
}
export function trackSoundSearch(arg0, arg1, arg2, id, arg4) {
  if (arg1.length > 0) {
    id = undefined;
    if (id != null) {
      id = id.id;
    }
    closure_6(arg4, id);
  }
  let id1;
  if (id != null) {
    id1 = id.id;
  }
  closure_7(arg2, arg4, id1, arg0);
}
export function searchSounds(arg0, availableSounds, stateFromStores, channel, arg4) {
  closure_0 = arg0;
  closure_1 = stateFromStores;
  closure_2 = channel;
  dependencyMap = availableSounds.reduce((acc, emojiId) => {
    const toLocaleLowerCaseResult = closure_0.toLocaleLowerCase();
    closure_0 = toLocaleLowerCaseResult;
    const soundboardSoundName = NitroPremiumSoundUtils.getSoundboardSoundName(emojiId);
    const toLocaleLowerCaseResult1 = soundboardSoundName.toLocaleLowerCase();
    let customEmojiById = null;
    if (null != emojiId.emojiId) {
      customEmojiById = EmojiStore.getCustomEmojiById(emojiId.emojiId);
    }
    let result = null;
    if (null != emojiId.emojiName) {
      result = UnicodeEmojisDefault.convertSurrogateToName(emojiId.emojiName, false);
    }
    let byName = null;
    if (null != result) {
      byName = UnicodeEmojisDefault.getByName(result);
    }
    if (null != customEmojiById) {
      items = [customEmojiById.name];
      let names = items;
    } else {
      names = undefined;
      if (byName != null) {
        names = byName.names;
      }
      if (names == null) {
        names = [];
      }
    }
    let num = 0;
    if (toLocaleLowerCaseResult === toLocaleLowerCaseResult1) {
      num = 8;
    }
    let sum = num;
    if (names.includes(toLocaleLowerCaseResult)) {
      sum = num + 7;
    }
    let sum1 = sum;
    if (toLocaleLowerCaseResult1.startsWith(toLocaleLowerCaseResult)) {
      sum1 = sum + 6;
    }
    let sum2 = sum1;
    if (names.some((item) => item.startsWith(toLocaleLowerCaseResult))) {
      sum2 = sum1 + 5;
    }
    let sum3 = sum2;
    if (toLocaleLowerCaseResult1.endsWith(toLocaleLowerCaseResult)) {
      sum3 = sum2 + 4;
    }
    let sum4 = sum3;
    if (names.some((item) => item.endsWith(toLocaleLowerCaseResult))) {
      sum4 = sum3 + 3;
    }
    let sum5 = sum4;
    if (fuzzysearchDefault(toLocaleLowerCaseResult, toLocaleLowerCaseResult1)) {
      sum5 = sum4 + 2;
    }
    let sum6 = sum5;
    if (names.some((item) => closure_1(closure_2[7])(toLocaleLowerCaseResult, item))) {
      sum6 = sum5 + 1;
    }
    let result1 = sum6 > 0;
    if (0 < sum6) {
      result1 = SoundboardUtils.canUseSoundboardSound(closure_1, emojiId, closure_2);
      const tmp4Result = SoundboardUtils;
    }
    let sum7 = sum6;
    if (result1) {
      sum7 = sum6 + 100;
    }
    acc[emojiId.soundId] = sum7;
    return acc;
  }, {});
  const found = availableSounds.filter((item) => dependencyMap[item.soundId] > 0);
  const sorted = found.sort((arg0, arg1) => dependencyMap[arg1.soundId] - dependencyMap[arg0.soundId]);
  if (availableSounds.length > 0) {
    let id;
    if (channel != null) {
      id = channel.id;
    }
    closure_6(arg4, id);
  }
  let id1;
  if (channel != null) {
    id1 = channel.id;
  }
  closure_7(sorted, arg4, id1, arg0);
  return sorted;
}
