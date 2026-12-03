// discord_app/modules/soundboard/native/SoundboardSoundPickerCategories.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../intl/index.native.tsx";
import native from "../../../design/void/native.tsx";
import HapticUtils from "../../haptics/HapticUtils.native.tsx";
import haptics_HapticFeedbackTypesDefault from "../../haptics/HapticFeedbackTypes.tsx";
import ClockIcon from "../../../design/components/Icon/native/redesign/generated/ClockIcon.tsx";
import GuildIconDefault from "../../guild/native/GuildIcon.tsx";
import SoundboardTypes from "../SoundboardTypes.tsx";
import LockIcon from "../../../design/components/Icon/native/redesign/generated/LockIcon.tsx";
import Pressables from "../../../design/void/Pressables/native/Pressables.tsx";
import LegacyBaseButton from "../../../../_runtime/06926_LegacyBaseButton.js";
import TrophyIcon from "../../../design/components/Icon/native/redesign/generated/TrophyIcon.tsx";
import PremiumFeatureUpsellUtils from "../../premium/roadblocks/native/utils/PremiumFeatureUpsellUtils.tsx";
import _modDef10978 from "../../../../_runtime/metro/10978__.js";
import _modDef18808 from "../../../../_runtime/metro/18808__.js";
import noop from "../../../../_runtime/metro/00019__.js";
import UserStore from "../../../stores/UserStore.tsx";

require = fn;
function SoundCategoryItem(style) {
  ({ category, handlePressCategory: require, index: importDefault, locked } = style);
  if (locked === undefined) {
    locked = false;
  }
  const tmp = closure_12();
  const type = category.categoryInfo.type;
  if (SoundboardTypes.SoundboardSoundGridSectionType.GUILD === type) {
    guild = category.categoryInfo.guild;
    let name = guild.name;
    const obj2 = { guild, style: tmp.guildItem };
    let tmp16Result = refs(GuildIconDefault, obj2);
    let tmp5 = null;
    let tmp6 = null;
  } else if (SoundboardTypes.SoundboardSoundGridSectionType.FAVORITES === type) {
    const intl5 = util.intl;
    name = intl5.string(util.t.y3LQCG);
    tmp5 = _modDef10978;
    tmp6 = null;
    tmp16Result = null;
  } else if (SoundboardTypes.SoundboardSoundGridSectionType.FREQUENTLY_USED === type) {
    const intl4 = util.intl;
    name = intl4.string(util.t["+cGVV6"]);
    const obj3 = { style: tmp.keyboardItem };
    tmp6 = refs(ClockIcon.ClockIcon, obj3);
    tmp5 = null;
    tmp16Result = null;
  } else if (SoundboardTypes.SoundboardSoundGridSectionType.DEFAULTS === type) {
    const intl3 = util.intl;
    name = intl3.string(util.t.Rtvk9X);
    tmp5 = _modDef18808;
    tmp6 = null;
    tmp16Result = null;
  } else if (SoundboardTypes.SoundboardSoundGridSectionType.SEARCH === type) {
    const intl2 = util.intl;
    name = intl2.string(util.t.sKt3xS);
    tmp5 = _modDef18808;
    tmp6 = null;
    tmp16Result = null;
  } else if (SoundboardTypes.SoundboardSoundGridSectionType.TOP_SOUNDS === type) {
    const intl = util.intl;
    const obj = { guildName: category.categoryInfo.guild.name };
    name = intl.formatToPlainString(util.t.GXs41w, obj);
    const obj4 = { style: tmp.keyboardItem };
    tmp6 = refs(TrophyIcon.TrophyIcon, obj4);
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
    accessibilityLabel: name,
    children: null,
  };
  const obj6 = { style: null, children: null };
  items = [tmp.item, style.style];
  obj6.style = items;
  if (tmp16Result == null) {
    tmp16Result = tmp6;
  }
  if (tmp16Result == null) {
    const obj7 = { style: tmp.keyboardItem, source: tmp5 };
    tmp16Result = refs(native.Icon, obj7);
  }
  const items1 = [tmp16Result];
  if (locked) {
    const obj8 = { style: tmp.lockContainer, children: null };
    const obj9 = { style: tmp.lock };
    obj8.children = refs(LockIcon.LockIcon, obj9);
    locked = refs(View, obj8);
  }
  items1[1] = locked;
  obj6.children = items1;
  obj5.children = closure_1_11(View, obj6);
  return refs(Pressables.PressableOpacity, obj5);
}
function SoundboardCategoryScrollView(ref) {
  const merged = Object.assign(ref, Object.assign({ ref: 0 }));
  const nativeGesture = LegacyBaseButton.useNativeGesture({ disallowInterruption: true });
  const obj2 = { gesture: nativeGesture, children: null };
  const obj3 = { ref: ref.ref };
  const merged1 = Object.assign(merged);
  obj3.nestedScrollEnabled = true;
  obj2.children = refs(React4, obj3);
  return refs(LegacyBaseButton.GestureDetector, obj2);
}
get_ActivityIndicator = fn(17);
({ ScrollView: closure_4, StyleSheet } = get_ActivityIndicator);
const View = get_ActivityIndicator.View;
const setSearchQuery = fn(18794).setSearchQuery;
const Constants = fn(1071);
({ CATEGORY_ICON_SIZE, EXPRESSION_FOOTER_HEIGHT } = Constants);
({ NODE_SIZE, NODE_MARGIN } = Constants);
const jsxProd = fn(21);
({ jsx: closure_10, jsxs: closure_11 } = jsxProd);
const createStyles = fn(5154);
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
const size2 = { width: 7.5, height: 7.5, tintColor: nativeDefault.colors.TEXT_DEFAULT };
obj.lock = size2;
let closure_12 = createStyles.createStyles(obj);
let obj4 = { opacity: 1, backgroundColor: nativeDefault.colors.INTERACTIVE_BACKGROUND_ACTIVE };
size = fn(2);
let result = size.fileFinishedImporting("modules/soundboard/native/SoundboardSoundPickerCategories.tsx");

export default noop.memo(function SoundboardSoundPickerCategories(guildId) {
  guildId = guildId.guildId;
  const categoryIndex = guildId.categoryIndex;
  const listRef = guildId.listRef;
  let stateFromStores;
  ({ categories, style } = guildId);
  const tmp = closure_12();
  noop = tmp;
  const ref = noop.useRef(null);
  StyleSheet = noop.useRef(null);
  const ref2 = noop.useRef(null);
  items = [categoryIndex];
  const effect = noop.useEffect(() => {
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
  const callback = noop.useCallback((nativeEvent) => {
    closure_5.current = 0;
    closure_6.current = nativeEvent.nativeEvent.layout.width;
  }, []);
  const items1 = [listRef];
  const callback1 = noop.useCallback((nativeEvent) => {
    nativeEvent = nativeEvent.nativeEvent;
    const contentOffset = nativeEvent.contentOffset;
    closure_5.current = contentOffset.x;
    closure_6.current = contentOffset.x + nativeEvent.layoutMeasurement.width;
  }, []);
  const callback2 = noop.useCallback((section) => {
    callback2("");
    setImmediate(() => {
      let current1;
      if (listRef != null) {
        current1 = listRef.current;
      }
      if (null != current1) {
        const current = listRef.current;
        const obj = { section, item: 0 };
        current.scrollToLocation(obj);
        const result = HapticUtils.triggerHapticFeedback(haptics_HapticFeedbackTypesDefault.IMPACT_LIGHT);
      }
    });
  }, items1);
  const items2 = [stateFromStores];
  stateFromStores = guildId(listRef[21]).useStateFromStores(items2, () =>
    categoryIndex(listRef[22]).canUseSoundboardEverywhere(stateFromStores.getCurrentUser()),
  );
  const items3 = [stateFromStores, guildId, callback2, categoryIndex, ,];
  ({ activeItem: arr4[4], fadedItem: arr4[5] } = tmp);
  const callback3 = noop.useCallback((arg0) => {
    ({ item, index } = arg0);
    let result = !stateFromStores;
    if (!stateFromStores) {
      result = PremiumFeatureUpsellUtils.isSoundboardSectionNitroLocked(guildId, item.categoryInfo);
    }
    const obj2 = { category: item, index, style: null, handlePressCategory: null, locked: null };
    if (null != categoryIndex) {
      if (index === categoryIndex) {
        let fadedItem = closure_3.activeItem;
      }
      obj2.style = fadedItem;
      obj2.handlePressCategory = callback2;
      obj2.locked = result;
      return tmp5(tmp6, obj2);
    }
    fadedItem = closure_3.fadedItem;
  }, items3);
  let obj2 = { hostName: "soundboard-footer", children: null };
  const obj3 = { style: null, children: null };
  const items4 = [tmp.container, { paddingBottom: categoryIndex(listRef[24])().bottom }, style];
  obj3.style = items4;
  const items5 = [
    closure_10(categoryIndex(listRef[26]), { style: StyleSheet.absoluteFill }),
    closure_10(guildId(listRef[27]).FlashList, {
      ref,
      style: tmp.list,
      onLayout: callback,
      onScroll: callback1,
      data: categories,
      extraData: categoryIndex,
      keyboardShouldPersistTaps: "always",
      horizontal: true,
      keyExtractor(key) {
        return String(key.key);
      },
      renderItem: callback3,
      renderScrollComponent: SoundboardCategoryScrollView,
      showsHorizontalScrollIndicator: false,
    }),
  ];
  obj3.children = items5;
  obj2.children = closure_11(ref2, obj3);
  return closure_10(guildId(listRef[25]).Portal, obj2);
});
