// discord_app/modules/soundboard/native/SoundboardSoundPickerCategories.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../intl/index.native.tsx";
import native from "../../../design/void/native.tsx";
import ClockIcon from "../../../design/components/Icon/native/redesign/generated/ClockIcon.tsx";
import GuildIconDefault from "../../guild/native/GuildIcon.tsx";
import SoundboardTypes from "../SoundboardTypes.tsx";
import LockIcon from "../../../design/components/Icon/native/redesign/generated/LockIcon.tsx";
import Pressables from "../../../design/void/Pressables/native/Pressables.tsx";
import LegacyBaseButton from "../../../../_runtime/06966_LegacyBaseButton.js";
import IndicatorDot from "../../../design/components/IndicatorDot/native/IndicatorDot.native.tsx";
import TrophyIcon from "../../../design/components/Icon/native/redesign/generated/TrophyIcon.tsx";
import PremiumFeatureUpsellUtils from "../../premium/roadblocks/native/utils/PremiumFeatureUpsellUtils.tsx";
import _modDef11096 from "../../../../_runtime/metro/11096__.js";
import _modDef18648 from "../../../../_runtime/metro/18648__.js";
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
  const tmp = closure_11();
  const type = category.categoryInfo.type;
  if (SoundboardTypes.SoundboardSoundGridSectionType.GUILD === type) {
    const guild = category.categoryInfo.guild;
    let name = guild.name;
    const obj2 = { guild, style: tmp.guildItem };
    let tmp16Result = React6(GuildIconDefault, obj2);
    let tmp5 = null;
    let tmp6 = null;
  } else if (SoundboardTypes.SoundboardSoundGridSectionType.FAVORITES === type) {
    const intl5 = util.intl;
    name = intl5.string(util.t.y3LQCG);
    tmp5 = _modDef11096;
    tmp6 = null;
    tmp16Result = null;
  } else if (SoundboardTypes.SoundboardSoundGridSectionType.FREQUENTLY_USED === type) {
    const intl4 = util.intl;
    name = intl4.string(util.t["+cGVV6"]);
    const obj3 = { style: tmp.keyboardItem };
    tmp6 = React6(ClockIcon.ClockIcon, obj3);
    tmp5 = null;
    tmp16Result = null;
  } else if (SoundboardTypes.SoundboardSoundGridSectionType.DEFAULTS === type) {
    const intl3 = util.intl;
    name = intl3.string(util.t.Rtvk9X);
    tmp5 = _modDef18648;
    tmp6 = null;
    tmp16Result = null;
  } else if (SoundboardTypes.SoundboardSoundGridSectionType.SEARCH === type) {
    const intl2 = util.intl;
    name = intl2.string(util.t.sKt3xS);
    tmp5 = _modDef18648;
    tmp6 = null;
    tmp16Result = null;
  } else if (SoundboardTypes.SoundboardSoundGridSectionType.TOP_SOUNDS === type) {
    const intl = util.intl;
    const obj = { guildName: category.categoryInfo.guild.name };
    name = intl.formatToPlainString(util.t.GXs41w, obj);
    const obj4 = { style: tmp.keyboardItem };
    tmp6 = React6(TrophyIcon.TrophyIcon, obj4);
    tmp5 = null;
    tmp16Result = null;
  } else {
    tmp5 = null;
    tmp6 = null;
    tmp16Result = null;
    name = null;
    if (SoundboardTypes.SoundboardSoundGridSectionType.NITRO_PREMIUM === type) {
      return null;
    }
  }
  const obj5 = {
    onPress() {
      return require(importDefault);
    },
    accessibilityRole: "button",
    accessibilityLabel: null,
    children: null,
  };
  let combined = name;
  if (flag) {
    const intl6 = util.intl;
    const _HermesInternal = HermesInternal;
    combined = "" + name + ", " + intl6.string(util.t.y2b7CA);
  }
  obj5.accessibilityLabel = combined;
  const obj6 = { style: null, children: null };
  items = [tmp.item, hasNewSound.style];
  obj6.style = items;
  if (tmp16Result == null) {
    tmp16Result = tmp6;
  }
  if (tmp16Result == null) {
    const obj7 = { style: tmp.keyboardItem, source: tmp5 };
    tmp16Result = React6(native.Icon, obj7);
  }
  const items1 = [tmp16Result, ,];
  if (locked) {
    const obj8 = { style: tmp.lockContainer, children: null };
    const obj9 = { style: tmp.lock };
    obj8.children = React6(LockIcon.LockIcon, obj9);
    locked = React6(View, obj8);
  }
  items1[1] = locked;
  if (flag) {
    const obj10 = { style: tmp.newSoundsDot, children: React6(IndicatorDot.IndicatorDot, {}) };
    flag = React6(View, obj10);
  }
  items1[2] = flag;
  obj6.children = items1;
  obj5.children = refs(View, obj6);
  return React6(Pressables.PressableOpacity, obj5);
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
const createStyles = fn(5186);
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
  item: null,
  fadedItem: { opacity: 0.5 },
  activeItem: null,
  guildItem: null,
  keyboardItem: null,
  lockContainer: null,
  newSoundsDot: null,
  lock: null,
};
let size = {
  margin: NODE_MARGIN,
  height: NODE_SIZE,
  width: NODE_SIZE,
  borderRadius: NODE_SIZE / 2,
  alignItems: "center",
  justifyContent: "center",
};
obj.item = size;
let obj3 = {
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
const size1 = {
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
obj.lockContainer = size1;
obj.newSoundsDot = { position: "absolute", right: 0, bottom: 0 };
const size2 = { width: 7.5, height: 7.5, tintColor: nativeDefault.colors.TEXT_DEFAULT };
obj.lock = size2;
let closure_11 = createStyles.createStyles(obj);
let obj4 = { opacity: 1, backgroundColor: nativeDefault.colors.INTERACTIVE_BACKGROUND_ACTIVE };
size = fn(2);
let result = size.fileFinishedImporting("modules/soundboard/native/SoundboardSoundPickerCategories.tsx");

export default noop.memo(function SoundboardSoundPickerCategories(guildId) {
  guildId = guildId.guildId;
  const categoryIndex = guildId.categoryIndex;
  const guildIdsWithNewSounds = guildId.guildIdsWithNewSounds;
  const onPressCategory = guildId.onPressCategory;
  ({ categories, style } = guildId);
  const tmp = closure_11();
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
  const stateFromStores = guildId(guildIdsWithNewSounds[19]).useStateFromStores(items1, () =>
    categoryIndex(guildIdsWithNewSounds[20]).canUseSoundboardEverywhere(ref2.getCurrentUser()),
  );
  const items2 = [stateFromStores, guildId, onPressCategory, categoryIndex, , ,];
  ({ activeItem: arr3[4], fadedItem: arr3[5] } = tmp);
  items2[6] = guildIdsWithNewSounds;
  const items3 = [categoryIndex, guildIdsWithNewSounds];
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
        if (guildIdsWithNewSounds != null) {
          hasItem = guildIdsWithNewSounds.has(item.categoryInfo.guild.id);
        }
        tmp11 = true === hasItem;
      }
      obj2.hasNewSound = tmp11;
      return tmp5(tmp6, obj2);
    }
    fadedItem = closure_4.fadedItem;
  }, items2);
  const memo = onPressCategory.useMemo(() => ({ categoryIndex, guildIdsWithNewSounds }), items3);
  let obj2 = { hostName: "soundboard-footer", children: null };
  const obj3 = { style: null, children: null };
  const items4 = [tmp.container, { paddingBottom: categoryIndex(guildIdsWithNewSounds[22])().bottom }, style];
  obj3.style = items4;
  const items5 = [
    closure_9(categoryIndex(guildIdsWithNewSounds[24]), { style: ref.absoluteFill }),
    closure_9(guildId(guildIdsWithNewSounds[25]).FlashList, {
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
  return closure_9(guildId(guildIdsWithNewSounds[23]).Portal, obj2);
});
