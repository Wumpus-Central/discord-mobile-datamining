// discord_app/modules/soundboard/native/SoundboardSoundPickerList.tsx
import apply from "../../../../_runtime/00012_apply.js";
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../intl/index.native.tsx";
import native from "../../../design/void/native.tsx";
import Text_Text from "../../../design/components/Text/native/Text.tsx";
import ClockIcon from "../../../design/components/Icon/native/redesign/generated/ClockIcon.tsx";
import GuildIcon from "../../guild/native/GuildIcon.tsx";
import SoundboardTypes from "../SoundboardTypes.tsx";
import Badge from "../../../design/components/Badge/native/Badge.native.tsx";
import FastListDefault from "../../../lib/native/FastList.tsx";
import TrophyIcon from "../../../design/components/Icon/native/redesign/generated/TrophyIcon.tsx";
import PremiumFeatureUpsellUtils from "../../premium/roadblocks/native/utils/PremiumFeatureUpsellUtils.tsx";
import PremiumUpsellSectionDivider from "../../premium/roadblocks/native/views/PremiumUpsellSectionDivider.tsx";
import PremiumUpsellGradientBackground from "../../premium/roadblocks/native/views/PremiumUpsellGradientBackground.tsx";
import chunkDefault from "../../../../_runtime/11613_chunk.js";
import _modDef11667 from "../../../../_runtime/metro/11667__.js";
import SoundButton from "SoundButton.tsx";
import _modDef19299 from "../../../../_runtime/metro/19299__.js";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";
import UserStore from "../../../stores/UserStore.tsx";

const require = globalThis.__r;
const GuildIconDefault = GuildIcon;
const PremiumUpsellSectionDividerDefault = PremiumUpsellSectionDivider;

require = fn;
function getSectionLabel(memo1) {
  const type = memo1.category.categoryInfo.type;
  if (SoundboardTypes.SoundboardSoundGridSectionType.GUILD === type) {
    return memo1.category.categoryInfo.guild.name;
  } else if (SoundboardTypes.SoundboardSoundGridSectionType.DEFAULTS === type) {
    const intl4 = util.intl;
    return intl4.string(util.t.Rtvk9X);
  } else if (SoundboardTypes.SoundboardSoundGridSectionType.FAVORITES === type) {
    const intl3 = util.intl;
    return intl3.string(util.t.y3LQCG);
  } else if (SoundboardTypes.SoundboardSoundGridSectionType.FREQUENTLY_USED === type) {
    const intl2 = util.intl;
    return intl2.string(util.t["+cGVV6"]);
  } else {
    if (SoundboardTypes.SoundboardSoundGridSectionType.SEARCH !== type) {
      if (SoundboardTypes.SoundboardSoundGridSectionType.NITRO_PREMIUM !== type) {
        if (SoundboardTypes.SoundboardSoundGridSectionType.TOP_SOUNDS === type) {
          const intl = util.intl;
          const obj = { guildName: memo1.category.categoryInfo.guild.name };
          return intl.formatToPlainString(util.t.GXs41w, obj);
        }
      }
    }
    return null;
  }
}
function SoundPickerButtonRow(section) {
  section = section.section;
  const channel = section.channel;
  ({ isNewSound: dependencyMap, newSheenStartTime: _slicedToArray, onPressSound: noop } = section);
  c6 = undefined;
  const tmp = closure_11();
  let soundButtonNotFirst = tmp;
  items = [c6];
  const stateFromStores = section(504).useStateFromStores(items, () =>
    channel(2183).canUseSoundboardEverywhere(isSectionLocked.getCurrentUser()),
  );
  if (null == section) {
    return null;
  } else {
    let result = !stateFromStores;
    if (!stateFromStores) {
      result = tmp2(10293).isSoundboardSectionNitroLocked(channel.guild_id, section.category.categoryInfo);
      const tmp2Result = tmp2(10293);
    }
    c6 = result;
    const obj2 = { style: tmp.row, children: null };
    if (result) {
      result = closure_8(tmp2(11571).PremiumUpsellGradientBackground, {});
    }
    const items1 = [
      result,
      section.soundsByRow[section.row].map((type, index) => {
        type = type.type;
        if (SoundboardTypes.SoundboardSoundItemType.SOUND === type) {
          const sound = type.sound;
          const obj = {
            sound,
            channel,
            style: null,
            isSectionLocked: null,
            isNew: null,
            newSheenStartTime: null,
            onPress: null,
          };
          soundButtonNotFirst = null;
          if (index > 0) {
            soundButtonNotFirst = soundButtonNotFirst.soundButtonNotFirst;
          }
          obj.style = soundButtonNotFirst;
          obj.isSectionLocked = isSectionLocked;
          let tmp15;
          if (dependencyMap != null) {
            tmp15 = dependencyMap(sound);
          }
          obj.isNew = true === tmp15;
          obj.newSheenStartTime = newSheenStartTime;
          obj.onPress = onPress;
          const _HermesInternal = HermesInternal;
          return React5(SoundButton.SoundButton, obj, "" + section.category.key + "-" + sound.soundId);
        } else if (SoundboardTypes.SoundboardSoundItemType.ADD_SOUND === type) {
          const _Error = Error;
          const error = new Error("ADD_SOUND Not implemented");
          throw error;
        }
      }),
    ];
    obj2.children = items1;
    return closure_9(soundButtonNotFirst, obj2);
  }
  let obj = section(504);
}
const View = fn(17).View;
const SoundboardStyleConstants = fn(19285);
({
  SOUND_ROW_HORIZONTAL_PADDING,
  SOUNDS_PER_ROW: metroImportDefault,
  SOUND_BUTTON_HEIGHT,
  SOUND_ROW_SPACING,
} = SoundboardStyleConstants);
const jsxProd = fn(21);
({ jsx: closure_8, jsxs: closure_9 } = jsxProd);
let sum = SOUND_BUTTON_HEIGHT + 8;
const createStyles = fn(5398);
let obj = {
  row: { height: sum, display: "flex", flexDirection: "row", paddingHorizontal: SOUND_ROW_HORIZONTAL_PADDING },
  sectionHeader: {
    flex: 1,
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    paddingTop: 16,
    paddingBottom: 8,
    backgroundColor: nativeDefault.colors.MOBILE_ACTIONSHEET_BACKGROUND,
    paddingHorizontal: SOUND_ROW_HORIZONTAL_PADDING,
  },
  sectionLabel: { flexShrink: 1 },
  newBadge: null,
  sectionIcon: null,
  soundButtonNotFirst: null,
};
let obj3 = {
  flex: 1,
  display: "flex",
  flexDirection: "row",
  alignItems: "center",
  paddingTop: 16,
  paddingBottom: 8,
  backgroundColor: nativeDefault.colors.MOBILE_ACTIONSHEET_BACKGROUND,
  paddingHorizontal: SOUND_ROW_HORIZONTAL_PADDING,
};
obj.newBadge = { marginStart: nativeDefault.space.PX_8 };
obj.sectionIcon = { height: 16, width: 16, borderRadius: 8, marginRight: 4 };
obj.soundButtonNotFirst = { marginLeft: SOUND_ROW_SPACING };
let closure_11 = createStyles.createStyles(obj);
let closure_14 = {
  code: "(function SoundboardSoundPickerListTsx1(){let[animatedSnapPoints,animatedPosition]=this.__closure;const snapPoints=animatedSnapPoints.get();const expandedPosition=snapPoints[snapPoints.length-1];return expandedPosition==null||expandedPosition<0?Number.MAX_SAFE_INTEGER:Math.max(0,Math.round(animatedPosition.get()-expandedPosition));})",
};
let closure_15 = {
  code: "(function SoundboardSoundPickerListTsx2(offscreenHeight,previous){let[scheduleOnRN,handleOffscreenHeightChange]=this.__closure;if(offscreenHeight!==previous){scheduleOnRN(handleOffscreenHeightChange,offscreenHeight);}})",
};
let obj4 = { marginStart: nativeDefault.space.PX_8 };
const size = fn(2);
let result = size.fileFinishedImporting("modules/soundboard/native/SoundboardSoundPickerList.tsx");

export function scrollToSoundboardCategory(current, categories, section, sum1, isNewSound) {
  _require = isNewSound;
  let num = -1;
  if (null != isNewSound) {
    num = -1;
    if (categories.categoryInfo.type === require("SoundboardTypes").SoundboardSoundGridSectionType.GUILD) {
      num = chunkDefault(categories.items, closure_7).findIndex((arr) =>
        arr.some((type) => {
          let tmp = type.type === closure_0(dependencyMap[8]).SoundboardSoundItemType.SOUND;
          if (tmp) {
            tmp = isNewSound(type.sound);
          }
          return tmp;
        }),
      );
      const obj = chunkDefault(categories.items, closure_7);
    }
  }
  if (num >= 2) {
    const scrollPosition = current.computeScrollPosition(section);
    const scrollPosition1 = current.computeScrollPosition(section, num);
    if (null != scrollPosition) {
      if (null != scrollPosition1) {
        if (
          scrollPosition1.scrollPosition + scrollPosition1.size - scrollPosition.scrollPosition >
          current.containerSize - sum1
        ) {
          const obj2 = { section, item: num, orientation: "top", paddingStart: 1.5 * closure_10 };
          current.scrollToLocation(obj2);
        }
      }
    }
  }
  current.scrollToLocation({ section, item: 0 });
  const obj3 = { section, item: 0 };
}
export const SoundboardSoundPickerList = noop.memo(function SoundboardSoundPickerListComponent(channel) {
  channel = channel.channel;
  _require = channel;
  let num = channel.insetBottom;
  if (num === undefined) {
    num = 0;
  }
  importDefault = num;
  ({
    scrollPosition: dependencyMap,
    onScroll: _slicedToArray,
    setCategoryIndex: noop,
    shouldShowPremiumUpsell: View,
    categories,
  } = channel);
  const newSoundCountsByGuildId = channel.newSoundCountsByGuildId;
  const showNewSoundBadges = channel.showNewSoundBadges;
  ({ onGuildSoundsSeen: closure_9, onPressSound } = channel);
  let sectionHeader;
  isNewSound = undefined;
  closure_17 = undefined;
  let memo2;
  closure_19 = undefined;
  let first;
  first1 = undefined;
  closure_24 = undefined;
  let memo3;
  closure_30 = undefined;
  closure_31 = undefined;
  closure_32 = undefined;
  closure_35 = undefined;
  closure_36 = undefined;
  function getSectionPosition(section) {
    const diff = section - 1;
    let result = !closure_32;
    if (!closure_32) {
      result = null != memo1[diff];
    }
    if (result) {
      result = PremiumFeatureUpsellUtils.isSoundboardSectionNitroLocked(
        channel.guild_id,
        memo1[diff].category.categoryInfo,
      );
    }
    let result1 = !closure_32;
    if (!closure_32) {
      result1 = null != memo1[section];
    }
    if (result1) {
      result1 = PremiumFeatureUpsellUtils.isSoundboardSectionNitroLocked(
        channel.guild_id,
        memo1[section].category.categoryInfo,
      );
    }
    sum = section + 1;
    let result2 = !closure_32;
    if (!closure_32) {
      result2 = null != memo1[sum];
    }
    if (result2) {
      result2 = PremiumFeatureUpsellUtils.isSoundboardSectionNitroLocked(
        channel.guild_id,
        memo1[sum].category.categoryInfo,
      );
    }
    if (!result1) {
      if (result2) {
        if (!result) {
          let START = PremiumUpsellSectionDivider.PremiumUpsellSectionDividerPosition.START;
        }
        return START;
      }
    }
    let END = null;
    if (result1) {
      END = null;
      if (!result2) {
        END = PremiumUpsellSectionDivider.PremiumUpsellSectionDividerPosition.END;
      }
    }
    START = END;
  }
  function forEachSectionInView(offsetY, fn) {
    offsetY = offsetY.offsetY;
    const diff = offsetY.listHeight - ref6.current - c1;
    if (diff > 0) {
      if (0 < memo1.length) {
        let num4 = 0;
        let num5 = 0;
        if (0 < offsetY + diff) {
          while (true) {
            let tmp2 = memo1[num4];
            if (null == tmp2) {
              let num = 0;
            } else {
              num = 42;
            }
            let num2 = 0;
            if (null != memo1[num4]) {
              num2 = sum;
            }
            let result = memo[num4] * num2;
            let num3 = 0;
            if (null != getSectionPosition(num4)) {
              num3 =
                PremiumUpsellSectionDivider.PREMIUM_UPSELL_SECTION_DIVIDER_HEIGHT +
                PremiumUpsellSectionDivider.PREMIUM_UPSELL_SECTION_DIVIDER_MARGIN;
            }
            sum = num5 + num + result + num3;
            if (sum > offsetY) {
              let tmp12 = fn(num4);
            }
            let sum1 = num4 + 1;
            if (sum1 >= memo1.length) {
              break;
            } else {
              num4 = sum1;
              num5 = sum;
              if (sum >= offsetY + diff) {
                break;
              }
            }
          }
        }
      }
    }
  }
  ({ listRef, isNewSound } = channel);
  sectionHeader = sectionHeader();
  const fontScale = require("useFontScale").useFontScale();
  items = [categories];
  const memo = noop.useMemo(
    () =>
      (function calculateRowsPerSection(categories, metroImportDefault) {
        items = [];
        const iter = categories[Symbol.iterator]();
        while (iter !== undefined) {
          let _Math = Math;
          let arr = items.push(Math.ceil(iter.next().items.length / metroImportDefault));
          continue;
        }
        return items;
      })(categories, metroImportDefault),
    items,
  );
  const items1 = [categories, fontScale];
  const memo1 = noop.useMemo(
    () =>
      (function getFastListSectionsFromCategories(categories, metroImportDefault, fontScale) {
        items = [];
        const iter = categories[Symbol.iterator]();
        const nextResult = iter.next();
        while (iter !== undefined) {
          let arr2 = _undefined(dependencyMap[10])(nextResult.items, metroImportDefault);
          let obj = {
            category: nextResult,
            height: arr2.length * onPressSound + (18 * fontScale + 8),
            soundsByRow: arr2,
          };
          let arr = items.push(obj);
          continue;
        }
        return items;
      })(categories, metroImportDefault, fontScale),
    items1,
  );
  const items2 = [memo1];
  closure_15 = noop.useMemo(() => memo1.map((height) => height.height), items2);
  let tmp6;
  if (showNewSoundBadges) {
    tmp6 = isNewSound;
  }
  isNewSound = tmp6;
  const tmp7 =
    null != tmp6 &&
    !noop.useContext(require("AccessibilityPreferencesContext").AccessibilityPreferencesContext).reducedMotion.enabled;
  closure_17 = tmp7;
  const items3 = [memo1, tmp6];
  memo2 = noop.useMemo(() => {
    set = new Set();
    if (null == isNewSound) {
      return set;
    } else {
      for (const item10014 of memo1) {
        let soundsByRow = item10014.soundsByRow;
        if (
          soundsByRow.some((arr) =>
            arr.some((type) => {
              let tmp = type.type === channel(dependencyMap[8]).SoundboardSoundItemType.SOUND;
              if (tmp) {
                tmp = closure_1_16(type.sound);
              }
              return tmp;
            }),
          )
        ) {
          let addResult = set.add(item10014.category.key);
        }
        continue;
      }
      return set;
    }
  }, items3);
  let obj = require("useFontScale");
  const tmp11 = _slicedToArray(noop.useState(new Map()), 2);
  closure_19 = tmp11[1];
  const map = new Map();
  noop.useRef(new Set());
  noop.useRef([]);
  const effect = noop.useEffect(
    () => () => {
      const current = ref.current;
      return current.forEach(clearTimeout);
    },
    [],
  );
  first = undefined;
  if (tmp7) {
    first = tmp11[0];
  }
  const items4 = [memo1, channel, tmp6, first, onPressSound];
  const callback = noop.useCallback((arg0, row) => {
    const obj = { row, section: memo1[arg0], channel, isNewSound, newSheenStartTime: null, onPressSound: null };
    value = undefined;
    if (first != null) {
      let key;
      if (tmp3[arg0] != null) {
        key = tmp5.category.key;
      }
      value = first.get(key);
    }
    obj.newSheenStartTime = value;
    obj.onPressSound = onPressSound;
    return React5(SoundPickerButtonRow, obj);
  }, items4);
  [first1, closure_24] = noop.useState(null);
  noop.useRef(0);
  noop.useRef(null);
  set = new Set();
  noop.useRef(new Set());
  memo3 = noop.useMemo(() => apply.debounce(closure_24, 100), []);
  const items5 = [memo3];
  const effect1 = noop.useEffect(() => () => memo3.cancel(), items5);
  const set1 = new Set();
  const bottomSheetInternal = require("BottomSheetModal").useBottomSheetInternal();
  ({ animatedPosition, animatedSnapPoints } = bottomSheetInternal);
  noop.useRef(Number.MAX_SAFE_INTEGER);
  const items6 = [memo3];
  const callback1 = noop.useCallback((current) => {
    closure_29.current = current;
    if (null != ref4.current) {
      const obj = { offsetY: ref3.current, listHeight: tmp.current };
      memo3(obj);
    }
  }, items6);
  const tmpResult = require("BottomSheetModal");
  const items7 = [memo1, animatedSnapPoints, animatedPosition];
  _require = undefined;
  importDefault = undefined;
  [tmp23, tmp24, tmp25] = items7;
  class SoundboardSoundPickerListTsx1 {
    constructor() {
      value = closure_0.get();
      tmp = value[value.length - 1];
      if (null != tmp) {
        num = 0;
        if (tmp >= 0) {
          tmp2 = globalThis;
          _Math = Math;
          _Math2 = Math;
          tmp3 = closure_1;
          MAX_SAFE_INTEGER = Math.max(0, Math.round(closure_1.get() - tmp));
        }
        return MAX_SAFE_INTEGER;
      }
      MAX_SAFE_INTEGER = Number.MAX_SAFE_INTEGER;
      return;
    }
  }
  const items8 = [tmp24, tmp25];
  SoundboardSoundPickerListTsx1.__closure = items8;
  SoundboardSoundPickerListTsx1.__workletHash = 14729688142634;
  SoundboardSoundPickerListTsx1.__initData = tmp23;
  const items9 = [closure_15, require("../../../../_runtime/metro/01715__.js").scheduleOnRN, callback1];
  _require = undefined;
  importDefault = undefined;
  [tmp26, tmp27, tmp28] = items9;
  class SoundboardSoundPickerListTsx2 {
    constructor(arg0, arg1) {
      if (channel !== arg1) {
        tmp = closure_0;
        tmp2 = closure_1;
        tmp3 = closure_0(closure_1, channel);
      }
      return;
    }
  }
  const items10 = [tmp27, tmp28];
  SoundboardSoundPickerListTsx2.__closure = items10;
  SoundboardSoundPickerListTsx2.__workletHash = 13961628102583;
  SoundboardSoundPickerListTsx2.__initData = tmp26;
  function getSectionHeaderSize(arg0) {
    if (null == tmp) {
      let num2 = 0;
    } else {
      num2 = 42;
    }
    return num2;
  }
  function getRowHeight(arg0) {
    let num = 0;
    if (null != memo1[arg0]) {
      num = sum;
    }
    return num;
  }
  function getSectionFooterSize(section) {
    let num = 0;
    if (null != getSectionPosition(section)) {
      num =
        PremiumUpsellSectionDivider.PREMIUM_UPSELL_SECTION_DIVIDER_HEIGHT +
        PremiumUpsellSectionDivider.PREMIUM_UPSELL_SECTION_DIVIDER_MARGIN;
    }
    return num;
  }
  const animatedReaction = require("../../../../_runtime/metro/01662__.js").useAnimatedReaction(
    SoundboardSoundPickerListTsx1,
    SoundboardSoundPickerListTsx2,
  );
  const tmpResult5 = require("../../../../_runtime/metro/01662__.js");
  closure_30 = require("apply").debounce((arg0) => {
    const rounded = Math.round(arg0);
    let num = 0;
    if (0 < closure_15.length) {
      first = closure_15[0];
      let num3 = 0;
      let num4 = 0;
      num = 0;
      if (rounded >= first) {
        sum = num4 + 1;
        const sum1 = num3 + 1;
        num = sum;
        while (sum1 < closure_15.length) {
          first = first + closure_15[sum1];
          num3 = sum1;
          num4 = sum;
          num = sum;
          if (rounded < first) {
            break;
          }
        }
      }
    }
    noop(num);
  });
  const tmpResult6 = require("apply");
  closure_31 = require("apply").debounce((arg0, arg1) => {
    const result = -arg1 / 2;
    const rounded = Math.round(arg0);
    let arr = closure_15;
    let num = 0;
    if (0 < closure_15.length) {
      sum = result + closure_15[0];
      let num3 = 0;
      let num4 = 0;
      arr = closure_15;
      num = 0;
      if (rounded >= sum) {
        const sum1 = num4 + 1;
        const sum2 = num3 + 1;
        arr = closure_15;
        num = sum1;
        while (sum2 < closure_15.length) {
          sum = sum + closure_15[sum2];
          num3 = sum2;
          num4 = sum1;
          arr = closure_15;
          num = sum1;
          if (rounded < sum) {
            break;
          }
        }
      }
    }
    const bound = Math.min(num, arr.length - 1);
    let result1 = !closure_32;
    if (!closure_32) {
      result1 = null != memo1[bound];
    }
    if (result1) {
      result1 = PremiumFeatureUpsellUtils.isSoundboardSectionNitroLocked(
        channel.guild_id,
        memo1[bound].category.categoryInfo,
      );
    }
    const result2 = View.set(result1);
  });
  const tmpResult7 = require("apply");
  const items11 = [categories];
  closure_32 = require("initialize").useStateFromStores(items11, () =>
    _undefined(2183).canUseSoundboardEverywhere(categories.getCurrentUser()),
  );
  closure_35 = noop.useEffectEvent((offsetY) => {
    forEachSectionInView(offsetY, (arg0) => {
      const categoryInfo = memo1[arg0].category.categoryInfo;
      let hasItem = categoryInfo.type === c0(6912).SoundboardSoundGridSectionType.GUILD;
      if (hasItem) {
        hasItem = set.has(categoryInfo.guild.id);
      }
      if (hasItem) {
        const current = ref.current;
        current.add(categoryInfo.guild.id);
        closure_1_9(categoryInfo.guild.id);
      }
    });
  });
  closure_36 = noop.useEffectEvent((offsetY) => {
    if (closure_17) {
      items = [];
      forEachSectionInView(offsetY, (arg0) => {
        let hasItem = memo2.has(key);
        if (hasItem) {
          const current = ref.current;
          hasItem = !current.has(key);
        }
        if (hasItem) {
          items.push(key);
        }
      });
      if (items.length > 0) {
        closure_129_0 = items;
        const _Date = Date;
        closure_129_1 = Date.now();
        const item = items.forEach((item) => {
          const current = ref.current;
          return current.add(item);
        });
        closure_19((arg0) => {
          items = [
            ...arg0,
            ...items.map((item) => {
              items = [item, closure_1_1];
              return items;
            }),
          ];
          return new Map(items);
        });
        let current = ref2.current;
        const _setTimeout = setTimeout;
        current.push(
          setTimeout(() => {
            closure_19((arg0) => {
              items = [...arg0];
              return new Map(
                items.filter((item) => {
                  [tmp] = item;
                  return !closure_1_0.includes(tmp);
                }),
              );
            });
          }, channel(19291).NEW_SOUND_SHEEN_TOTAL_MS),
        );
      }
    }
  });
  const items12 = [first1, newSoundCountsByGuildId, memo1];
  const effect2 = noop.useEffect(() => {
    if (null != first1) {
      if (0 !== newSoundCountsByGuildId.size) {
        const _setTimeout = setTimeout;
        const timeout = setTimeout(() => closure_1_35(first1), 400);
        return () => clearTimeout(closure_0);
      }
    }
  }, items12);
  const items13 = [first1, memo2, memo1];
  const effect3 = noop.useEffect(() => {
    if (null != first1) {
      if (0 !== memo2.size) {
        const _setTimeout = setTimeout;
        const timeout = setTimeout(() => closure_1_36(first1), 100);
        return () => clearTimeout(closure_0);
      }
    }
  }, items13);
  return showNewSoundBadges(FastListDefault, {
    onLayout(nativeEvent) {
      closure_31(0, nativeEvent.nativeEvent.layout.height);
      closure_26.current = nativeEvent.nativeEvent.layout.height;
      let tmp2 = ref5.current.size < newSoundCountsByGuildId.size;
      if (!tmp2) {
        let tmp3 = closure_17;
        if (closure_17) {
          tmp3 = ref.current.size < memo2.size;
        }
        tmp2 = tmp3;
      }
      if (tmp2) {
        const obj = { offsetY: ref3.current, listHeight: nativeEvent.nativeEvent.layout.height };
        memo3(obj);
      }
    },
    sections: memo,
    sectionSize: getSectionHeaderSize,
    itemSize: getRowHeight,
    sectionFooterSize: getSectionFooterSize,
    ref: listRef,
    renderItem: callback,
    renderSection: function renderSectionHeader(arg0) {
      let result = !closure_32;
      if (!closure_32) {
        result = null != memo1[arg0];
      }
      if (result) {
        result = PremiumFeatureUpsellUtils.isSoundboardSectionNitroLocked(
          channel.guild_id,
          memo1[arg0].category.categoryInfo,
        );
      }
      const categoryInfo = tmp2.category.categoryInfo;
      let num = 0;
      if (showNewSoundBadges) {
        num = 0;
        if (categoryInfo.type === SoundboardTypes.SoundboardSoundGridSectionType.GUILD) {
          let num2 = newSoundCountsByGuildId.get(categoryInfo.guild.id);
          if (num2 == null) {
            num2 = 0;
          }
          num = num2;
        }
      }
      const obj2 = { style: sectionHeader.sectionHeader, children: null };
      if (result) {
        result = React5(PremiumUpsellGradientBackground.PremiumUpsellGradientBackground, {});
      }
      items = [result, , ,];
      const type = tmp2.category.categoryInfo.type;
      if (SoundboardTypes.SoundboardSoundGridSectionType.GUILD === type) {
        const obj3 = {
          size: GuildIcon.GuildIconSizes.XXSMALL_12,
          guild: tmp2.category.categoryInfo.guild,
          style: sectionHeader.sectionIcon,
        };
        let tmp12Result = React5(GuildIconDefault, obj3);
      } else if (SoundboardTypes.SoundboardSoundGridSectionType.DEFAULTS === type) {
        const obj4 = { source: _modDef19299, style: sectionHeader.sectionIcon };
        tmp12Result = React5(native.Icon, obj4);
      } else if (SoundboardTypes.SoundboardSoundGridSectionType.FAVORITES === type) {
        const obj5 = { source: _modDef11667, style: sectionHeader.sectionIcon };
        tmp12Result = React5(native.Icon, obj5);
      } else if (SoundboardTypes.SoundboardSoundGridSectionType.FREQUENTLY_USED === type) {
        const obj6 = { style: sectionHeader.sectionIcon };
        tmp12Result = React5(ClockIcon.ClockIcon, obj6);
      } else {
        tmp12Result = null;
        if (SoundboardTypes.SoundboardSoundGridSectionType.SEARCH !== type) {
          tmp12Result = null;
          if (SoundboardTypes.SoundboardSoundGridSectionType.NITRO_PREMIUM !== type) {
            if (SoundboardTypes.SoundboardSoundGridSectionType.TOP_SOUNDS === type) {
              const obj7 = { style: sectionHeader.sectionIcon };
              tmp12Result = React5(TrophyIcon.TrophyIcon, obj7);
            }
          }
        }
      }
      items[1] = tmp12Result;
      items[2] = React5(Text_Text.Text, {
        accessibilityRole: "header",
        lineClamp: 1,
        variant: "heading-xs/semibold",
        style: sectionHeader.sectionLabel,
        children: getSectionLabel(memo1[arg0]),
      });
      let tmp12Result2 = num > 0;
      if (tmp12Result2) {
        const obj9 = { style: sectionHeader.newBadge, children: null };
        const obj10 = { type: null, variant: "primary" };
        const obj11 = { text: null };
        const intl = util.intl;
        const obj12 = { count: num };
        obj11.text = intl.formatToPlainString(util.t.uL4ClK, obj12);
        obj10.type = obj11;
        obj9.children = React5(Badge.Badge, obj10);
        tmp12Result2 = React5(View, obj9);
      }
      const obj8 = {
        accessibilityRole: "header",
        lineClamp: 1,
        variant: "heading-xs/semibold",
        style: sectionHeader.sectionLabel,
        children: getSectionLabel(memo1[arg0]),
      };
      items[3] = tmp12Result2;
      obj2.children = items;
      return React5(View, { children: React6(View, obj2) }, memo1[arg0].category.key);
    },
    renderSectionFooter(section) {
      const tmp = getSectionPosition(section);
      let tmp2 = null;
      if (null != tmp) {
        const obj = { position: tmp };
        tmp2 = React5(PremiumUpsellSectionDividerDefault, obj);
      }
      return tmp2;
    },
    insetEnd: num,
    onScroll: function handleScroll(nativeEvent) {
      nativeEvent = nativeEvent.nativeEvent;
      const y = nativeEvent.contentOffset.y;
      closure_25.current = y;
      let tmp = ref5.current.size < newSoundCountsByGuildId.size;
      if (!tmp) {
        let tmp2 = closure_17;
        if (closure_17) {
          tmp2 = ref.current.size < memo2.size;
        }
        tmp = tmp2;
      }
      if (tmp) {
        const obj = { offsetY: y, listHeight: nativeEvent.layoutMeasurement.height };
        memo3(obj);
      }
      closure_30(y);
      closure_31(y, nativeEvent.layoutMeasurement.height);
      if (nativeEvent.layoutMeasurement.height + nativeEvent.contentOffset.y < nativeEvent.contentSize.height - 20) {
        if (null != dependencyMap) {
          const result = dependencyMap.set(y);
        }
        if (_slicedToArray != null) {
          _slicedToArray(nativeEvent);
        }
      }
    },
    keyboardShouldPersistTaps: "handled",
    optimizeListItemRender: true,
    inActionSheet: true,
  });
});
