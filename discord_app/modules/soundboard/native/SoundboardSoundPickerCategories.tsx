// discord_app/modules/soundboard/native/SoundboardSoundPickerCategories.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../intl/index.native.tsx";
import native from "../../../design/void/native.tsx";
import ClockIcon from "../../../design/components/Icon/native/redesign/generated/ClockIcon.tsx";
import GuildIconDefault from "../../guild/native/GuildIcon.tsx";
import SoundboardTypes from "../SoundboardTypes.tsx";
import LockIcon from "../../../design/components/Icon/native/redesign/generated/LockIcon.tsx";
import Pressables from "../../../design/void/Pressables/native/Pressables.tsx";
import LegacyBaseButton from "../../../../_runtime/06984_LegacyBaseButton.js";
import IndicatorDot from "../../../design/components/IndicatorDot/native/IndicatorDot.native.tsx";
import ClipViewDefault from "../../../design/components/Icon/native/ClipView.tsx";
import TrophyIcon from "../../../design/components/Icon/native/redesign/generated/TrophyIcon.tsx";
import PremiumFeatureUpsellUtils from "../../premium/roadblocks/native/utils/PremiumFeatureUpsellUtils.tsx";
import _modDef11162 from "../../../../_runtime/metro/11162__.js";
import _modDef18754 from "../../../../_runtime/metro/18754__.js";
import noop from "../../../../_runtime/metro/00019__.js";
import UserStore from "../../../stores/UserStore.tsx";

require = fn;
function SoundCategoryItem(hasNewSound) {
  ({ category, handlePressCategory: require, index: importDefault, locked } = hasNewSound);
  if (locked === undefined) {
    locked = false;
  }
  let flag = hasNewSound.hasNewSound;
  if (flag === undefined) {
    flag = false;
  }
  const tmp = closure_12();
  const type = category.categoryInfo.type;
  if (SoundboardTypes.SoundboardSoundGridSectionType.GUILD === type) {
    const guild = category.categoryInfo.guild;
    const name = guild.name;
    const obj2 = { guild, style: tmp.guildItem };
    const tmp16 = React6(GuildIconDefault, obj2);
    let tmp5 = null;
    let tmp6 = null;
    let tmp18Result = tmp16;
    let stringResult = name;
    if (flag) {
      const obj3 = { style: tmp.guildItem, cutouts: items, children: tmp16 };
      tmp18Result = React6(ClipViewDefault, obj3);
      tmp5 = null;
      tmp6 = null;
      stringResult = name;
    }
  } else if (SoundboardTypes.SoundboardSoundGridSectionType.FAVORITES === type) {
    const intl5 = util.intl;
    stringResult = intl5.string(util.t.y3LQCG);
    tmp5 = _modDef11162;
    tmp6 = null;
    tmp18Result = null;
  } else if (SoundboardTypes.SoundboardSoundGridSectionType.FREQUENTLY_USED === type) {
    const intl4 = util.intl;
    stringResult = intl4.string(util.t["+cGVV6"]);
    const obj4 = { style: tmp.keyboardItem };
    tmp6 = React6(ClockIcon.ClockIcon, obj4);
    tmp5 = null;
    tmp18Result = null;
  } else if (SoundboardTypes.SoundboardSoundGridSectionType.DEFAULTS === type) {
    const intl3 = util.intl;
    stringResult = intl3.string(util.t.Rtvk9X);
    tmp5 = _modDef18754;
    tmp6 = null;
    tmp18Result = null;
  } else if (SoundboardTypes.SoundboardSoundGridSectionType.SEARCH === type) {
    const intl2 = util.intl;
    stringResult = intl2.string(util.t.sKt3xS);
    tmp5 = _modDef18754;
    tmp6 = null;
    tmp18Result = null;
  } else if (SoundboardTypes.SoundboardSoundGridSectionType.TOP_SOUNDS === type) {
    const intl = util.intl;
    const obj = { guildName: category.categoryInfo.guild.name };
    stringResult = intl.formatToPlainString(util.t.GXs41w, obj);
    const obj5 = { style: tmp.keyboardItem };
    tmp6 = React6(TrophyIcon.TrophyIcon, obj5);
    tmp5 = null;
    tmp18Result = null;
  } else {
    tmp5 = null;
    tmp6 = null;
    tmp18Result = null;
    stringResult = null;
    if (SoundboardTypes.SoundboardSoundGridSectionType.NITRO_PREMIUM === type) {
      return null;
    }
  }
  const obj6 = {
    onPress() {
      return require(importDefault);
    },
    accessibilityRole: "button",
    accessibilityLabel: null,
    children: null,
  };
  let combined = stringResult;
  if (flag) {
    const intl6 = util.intl;
    const _HermesInternal = HermesInternal;
    combined = "" + stringResult + ", " + intl6.string(util.t.y2b7CA);
  }
  obj6.accessibilityLabel = combined;
  const obj7 = { style: null, children: null };
  items = [tmp.item, hasNewSound.style];
  obj7.style = items;
  if (tmp18Result == null) {
    tmp18Result = tmp6;
  }
  if (tmp18Result == null) {
    const obj8 = { style: tmp.keyboardItem, source: tmp5 };
    tmp18Result = React6(native.Icon, obj8);
  }
  const items1 = [tmp18Result, ,];
  if (locked) {
    const obj9 = { style: tmp.lockContainer, children: null };
    const obj10 = { style: tmp.lock };
    obj9.children = React6(LockIcon.LockIcon, obj10);
    locked = React6(View, obj9);
  }
  items1[1] = locked;
  if (flag) {
    const obj11 = { style: tmp.newSoundsDot, children: React6(IndicatorDot.IndicatorDot, { size: "md" }) };
    flag = React6(View, obj11);
  }
  items1[2] = flag;
  obj7.children = items1;
  obj6.children = refs(View, obj7);
  return React6(Pressables.PressableOpacity, obj6);
}
function SoundboardCategoryScrollView(ref) {
  const merged = Object.assign(ref, Object.assign({ ref: 0 }));
  const nativeGesture = LegacyBaseButton.useNativeGesture({ disallowInterruption: true });
  const obj2 = { gesture: nativeGesture, children: null };
  const obj3 = { ref: ref.ref };
  const merged1 = Object.assign(merged);
  obj3.nestedScrollEnabled = true;
  obj2.children = React6(React4, obj3);
  return React6(LegacyBaseButton.GestureDetector, obj2);
}
get_ActivityIndicator = fn(17);
({ ScrollView: closure_4, StyleSheet } = get_ActivityIndicator);
const View = get_ActivityIndicator.View;
const Constants = fn(1071);
({ CATEGORY_ICON_SIZE, EXPRESSION_FOOTER_HEIGHT } = Constants);
({ NODE_SIZE, NODE_MARGIN } = Constants);
const jsxProd = fn(21);
({ jsx: closure_9, jsxs: closure_10 } = jsxProd);
const diff = NODE_SIZE - 5 - 4 - (NODE_SIZE - CATEGORY_ICON_SIZE) / 2 - 6;
const point = { shape: fn(8790).CutoutShape.Circle, x: diff, y: diff, size: 12 };
let items = [point];
const createStyles = fn(5204);
let obj = {
  container: {
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: 8,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH,
    borderTopColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST,
  },
  list: { flex: 1, height: EXPRESSION_FOOTER_HEIGHT },
  item: {
    margin: NODE_MARGIN,
    height: NODE_SIZE,
    width: NODE_SIZE,
    borderRadius: NODE_SIZE / 2,
    alignItems: "center",
    justifyContent: "center",
  },
  fadedItem: { opacity: 0.5 },
  activeItem: null,
  guildItem: null,
  keyboardItem: null,
  lockContainer: null,
  newSoundsDot: null,
  lock: null,
};
let obj2 = {
  borderTopWidth: StyleSheet.hairlineWidth,
  paddingHorizontal: 8,
  flexDirection: "row",
  alignItems: "center",
  backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH,
  borderTopColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST,
};
obj.activeItem = { opacity: 1, backgroundColor: nativeDefault.colors.INTERACTIVE_BACKGROUND_ACTIVE };
obj.guildItem = { height: CATEGORY_ICON_SIZE, width: CATEGORY_ICON_SIZE, borderRadius: CATEGORY_ICON_SIZE / 2 };
obj.keyboardItem = { height: CATEGORY_ICON_SIZE, width: CATEGORY_ICON_SIZE };
let size = {
  width: 12,
  height: 12,
  position: "absolute",
  bottom: 0,
  end: 0,
  backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW,
  borderRadius: nativeDefault.radii.round,
  alignItems: "center",
  justifyContent: "center",
};
obj.lockContainer = size;
obj.newSoundsDot = { position: "absolute", right: 5, bottom: 5 };
const size1 = { width: 7.5, height: 7.5, tintColor: nativeDefault.colors.TEXT_DEFAULT };
obj.lock = size1;
let closure_12 = createStyles.createStyles(obj);
let obj4 = { opacity: 1, backgroundColor: nativeDefault.colors.INTERACTIVE_BACKGROUND_ACTIVE };
size = fn(2);
let result = size.fileFinishedImporting("modules/soundboard/native/SoundboardSoundPickerCategories.tsx");

export default noop.memo(function SoundboardSoundPickerCategories(guildId) {
  guildId = guildId.guildId;
  const categoryIndex = guildId.categoryIndex;
  const newSoundCountsByGuildId = guildId.newSoundCountsByGuildId;
  const onPressCategory = guildId.onPressCategory;
  ({ categories, style } = guildId);
  const tmp = closure_12();
  closure_4 = tmp;
  onPressCategory.useRef(null);
  const ref = onPressCategory.useRef(null);
  const ref2 = onPressCategory.useRef(null);
  items = [categoryIndex];
  const effect = onPressCategory.useEffect(() => {
    if (null != ref.current) {
      if (null != ref2.current) {
        if (null != ref.current) {
          const result = categoryIndex * EXPRESSION_FOOTER_HEIGHT;
          if (tmp7) {
            const current = tmp3.current;
            const obj = { offset: result };
            current.scrollToOffset(obj);
          }
          tmp7 = result > tmp2.current || result < tmp.current;
        }
      }
    }
  }, items);
  const callback = onPressCategory.useCallback((nativeEvent) => {
    closure_6.current = 0;
    closure_7.current = nativeEvent.nativeEvent.layout.width;
  }, []);
  const callback1 = onPressCategory.useCallback((nativeEvent) => {
    nativeEvent = nativeEvent.nativeEvent;
    const contentOffset = nativeEvent.contentOffset;
    closure_6.current = contentOffset.x;
    closure_7.current = contentOffset.x + nativeEvent.layoutMeasurement.width;
  }, []);
  const items1 = [ref2];
  const stateFromStores = guildId(newSoundCountsByGuildId[20]).useStateFromStores(items1, () =>
    categoryIndex(newSoundCountsByGuildId[21]).canUseSoundboardEverywhere(ref2.getCurrentUser()),
  );
  const items2 = [stateFromStores, guildId, onPressCategory, categoryIndex, , ,];
  ({ activeItem: arr3[4], fadedItem: arr3[5] } = tmp);
  items2[6] = newSoundCountsByGuildId;
  const items3 = [categoryIndex, newSoundCountsByGuildId];
  const callback2 = onPressCategory.useCallback((arg0) => {
    ({ item, index } = arg0);
    let result = !stateFromStores;
    if (!stateFromStores) {
      result = PremiumFeatureUpsellUtils.isSoundboardSectionNitroLocked(guildId, item.categoryInfo);
    }
    const obj2 = { category: item, index, style: null, handlePressCategory: null, locked: null, hasNewSound: null };
    if (null != categoryIndex) {
      if (index === categoryIndex) {
        let fadedItem = closure_4.activeItem;
      }
      obj2.style = fadedItem;
      obj2.handlePressCategory = onPressCategory;
      obj2.locked = result;
      let tmp11 = item.categoryInfo.type === SoundboardTypes.SoundboardSoundGridSectionType.GUILD;
      if (tmp11) {
        let hasItem;
        if (newSoundCountsByGuildId != null) {
          hasItem = newSoundCountsByGuildId.has(item.categoryInfo.guild.id);
        }
        tmp11 = true === hasItem;
      }
      obj2.hasNewSound = tmp11;
      return tmp5(tmp6, obj2);
    }
    fadedItem = closure_4.fadedItem;
  }, items2);
  const memo = onPressCategory.useMemo(() => ({ categoryIndex, newSoundCountsByGuildId }), items3);
  let obj2 = { hostName: "soundboard-footer", children: null };
  const obj3 = { style: null, children: null };
  const items4 = [tmp.container, { paddingBottom: categoryIndex(newSoundCountsByGuildId[23])().bottom }, style];
  obj3.style = items4;
  const items5 = [
    closure_9(categoryIndex(newSoundCountsByGuildId[25]), { style: ref.absoluteFill }),
    closure_9(guildId(newSoundCountsByGuildId[26]).FlashList, {
      ref,
      style: tmp.list,
      onLayout: callback,
      onScroll: callback1,
      data: categories,
      extraData: memo,
      keyboardShouldPersistTaps: "always",
      horizontal: true,
      keyExtractor(key) {
        return String(key.key);
      },
      renderItem: callback2,
      renderScrollComponent: SoundboardCategoryScrollView,
      showsHorizontalScrollIndicator: false,
    }),
  ];
  obj3.children = items5;
  obj2.children = closure_10(ref, obj3);
  return closure_9(guildId(newSoundCountsByGuildId[24]).Portal, obj2);
});
