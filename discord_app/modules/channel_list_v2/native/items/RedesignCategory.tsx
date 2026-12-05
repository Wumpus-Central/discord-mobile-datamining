// discord_app/modules/channel_list_v2/native/items/RedesignCategory.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import PlatformUtils from "../../../../utils/PlatformUtils.tsx";
import useChannelNameDefault from "../../../channel/useChannelName.tsx";
import CircleXIcon from "../../../../design/components/Icon/native/redesign/generated/CircleXIcon.tsx";
import OptInChannelsActionCreators from "../../../opt_in_channels/OptInChannelsActionCreators.tsx";
import Sheet_showSimpleActionSheet from "../../../../design/components/Sheet/native/showSimpleActionSheet.native.tsx";
import openChannelLongPressActionSheet from "../../../channel/native/openChannelLongPressActionSheet.tsx";
import CategoryCollapseActionCreators from "../../../../actions/CategoryCollapseActionCreators.tsx";
import useFavoritesGuildCategoryAddActionDefault from "../../../favorites/hooks/useFavoritesGuildCategoryAddAction.tsx";
import useFavoritesGuildCategoryFullNoticeDefault from "../../../favorites/hooks/useFavoritesGuildCategoryFullNotice.tsx";
import useFavoritesGuildCategoryLongPressDefault from "../../../favorites/native/action/useFavoritesGuildCategoryLongPress.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";
import RecentlyActiveCollapseStore from "../../../opt_in_channels/RecentlyActiveCollapseStore.tsx";
import CategoryCollapseStore from "../../../../stores/CategoryCollapseStore.tsx";
import UserGuildSettingsStore from "../../../../stores/UserGuildSettingsStore.tsx";

require = fn;
function renderCategoryItem(muted) {
  ({ name, icon, note, noteAlignment } = muted);
  if (noteAlignment === undefined) {
    noteAlignment = "inline";
  }
  let flag = muted.muted;
  if (flag === undefined) {
    flag = false;
  }
  ({ onPress, onLongPress, withMarginTop, styles, trailingAction } = muted);
  const longPressAction = muted.longPressAction;
  items = [styles.categoryWrapper];
  const obj = { paddingLeft: longPressAction(575).space.PX_16, marginTop: null, marginBottom: null };
  let num = 0;
  if (withMarginTop) {
    num = closure_9;
  }
  obj.marginTop = num;
  obj.marginBottom = marginBottom;
  items[1] = obj;
  let tmp35Result = name;
  if (typeof name === "string") {
    let str = "text-subtle";
    if (flag) {
      str = "text-muted";
    }
    const obj2 = {
      experimental_useNativeText: true,
      variant: "body-sm/semibold",
      color: str,
      lineClamp: 1,
      style: styles.categoryText,
      children: name,
    };
    tmp35Result = closure_12(trailingAction(5707).Text, obj2);
  }
  let tmp5 = null;
  if (null != icon) {
    obj3 = { style: styles.iconWrapperStyles, children: icon };
    tmp5 = closure_12(View, obj3);
  }
  let Icon;
  if (trailingAction != null) {
    Icon = trailingAction.Icon;
  }
  if (Icon == null) {
    Icon = trailingAction(13682).PlusMediumIcon;
  }
  if (null == trailingAction) {
    const items1 = [tmp35Result, ,];
    if (null == note) {
      obj4 = { children: null };
      items1[1] = null;
      items1[2] = tmp5;
      obj4.children = items1;
      const tmp16Result = closure_14(tmp17, obj4);
      const items2 = [];
      if (null != trailingAction) {
        const obj6 = { name, label: trailingAction.label };
        items2.push(obj6);
      }
      if (null != longPressAction) {
        const obj7 = { name: name2, label: longPressAction.label };
        items2.push(obj7);
      }
      if (null == onPress) {
        if (null == onLongPress) {
          let categoryMain = items;
          if (tmp25) {
            categoryMain = styles.categoryMain;
          }
          const obj8 = { accessibilityRole: "header", style: categoryMain, children: tmp16Result };
          let tmp30Result = closure_12(View, obj8);
        }
        let tmp16Result2 = tmp30Result;
        if (tmp25) {
          const items3 = [styles.categoryRow];
          let num2 = 0;
          if (withMarginTop) {
            num2 = closure_9;
          }
          const obj9 = { style: null, children: null };
          const obj10 = { marginTop: num2, marginBottom };
          items3[1] = obj10;
          obj9.style = items3;
          const items4 = [tmp30Result, null];
          obj9.children = items4;
          tmp16Result2 = closure_14(View, obj9);
        }
        return tmp16Result2;
      }
      const obj11 = {
        accessibilityRole: "header",
        accessibilityState: muted.accessibilityState,
        accessibilityActions: null,
        onAccessibilityAction: null,
        onPress: null,
        onLongPress: null,
        style: null,
        children: null,
      };
      let tmp32;
      if (items2.length > 0) {
        tmp32 = items2;
      }
      obj11.accessibilityActions = tmp32;
      let handleAccessibilityAction;
      if (items2.length > 0) {
        handleAccessibilityAction = function handleAccessibilityAction(nativeEvent) {
          const actionName = nativeEvent.nativeEvent.actionName;
          if (c18 === actionName) {
            if (trailingAction != null) {
              trailingAction.perform();
            }
          } else if (c19 === actionName) {
            if (longPressAction != null) {
              longPressAction.perform();
            }
          }
        };
      }
      obj11.onAccessibilityAction = handleAccessibilityAction;
      obj11.onPress = onPress;
      obj11.onLongPress = onLongPress;
      if (null != null) {
        items = styles.categoryMain;
      }
      obj11.style = items;
      obj11.children = tmp16Result;
      tmp30Result = closure_12(trailingAction(6808).PressableHighlight, obj11);
    } else {
      const obj12 = { style: "end" === noteAlignment ? styles.endAlignedWrapper : styles.noteWrapper, children: note };
      closure_12(View, obj12);
    }
  } else {
    const obj13 = { style: styles.endAlignedWrapper, children: null };
    let obj14 = {
      accessibilityRole: "button",
      accessibilityLabel: null,
      onPress: null,
      hitSlop: null,
      androidRippleConfig: null,
      children: null,
    };
    ({ label: obj5.accessibilityLabel, perform: obj5.onPress } = trailingAction);
    obj14.hitSlop = hitSlop;
    obj14.androidRippleConfig = androidRippleConfig;
    colors = tmp(575).colors;
    const obj27 = { accessible: false, size: "xxs", color: flag ? colors.ICON_MUTED : colors.TEXT_SUBTLE };
    colors = closure_12(Icon, obj27);
    obj14.children = colors;
    obj14 = closure_12(trailingAction(6808).PressableOpacity, obj14);
    obj13.children = obj14;
    closure_12(View, obj13);
  }
  tmp = longPressAction;
}
const View = fn(17).View;
const RedesignChannelListConstants = fn(5744);
({
  CATEGORY_MARGIN_BOTTOM: closure_8,
  CATEGORY_MARGIN_TOP: closure_9,
  CATEGORY_NAME_LINE_HEIGHT: closure_10,
  CATEGORY_VERTICAL_PADDING: closure_11,
} = RedesignChannelListConstants);
const jsxProd = fn(21);
({ jsx: closure_12, Fragment: map1, jsxs: closure_14 } = jsxProd);
const createStyles = fn(5186);
const styles = createStyles.createStyles(() => {
  const obj = {
    categoryWrapper: {
      display: "flex",
      flexDirection: "row",
      alignItems: "center",
      paddingVertical,
      paddingRight: nativeDefault.space.PX_16,
    },
    categoryText: null,
    noteWrapper: null,
    iconWrapperStyles: null,
    endAlignedWrapper: null,
    categoryRow: null,
    categoryMain: null,
  };
  const obj2 = {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    paddingVertical,
    paddingRight: nativeDefault.space.PX_16,
  };
  let num = 0;
  if (obj3.isAndroid()) {
    num = -1;
  }
  obj.categoryText = { flexShrink: 1, marginTop: num, lineHeight };
  obj.noteWrapper = { marginLeft: 4 };
  obj.iconWrapperStyles = { marginLeft: 4 };
  obj3 = PlatformUtils;
  obj4 = { flexShrink: 1, marginTop: num, lineHeight };
  obj.endAlignedWrapper = { paddingLeft: nativeDefault.space.PX_8, marginLeft: "auto", alignSelf: "center" };
  const obj5 = { paddingLeft: nativeDefault.space.PX_8, marginLeft: "auto", alignSelf: "center" };
  obj.categoryRow = { flexDirection: "row", alignItems: "stretch", paddingRight: nativeDefault.space.PX_16 };
  const obj6 = { flexDirection: "row", alignItems: "stretch", paddingRight: nativeDefault.space.PX_16 };
  obj.categoryMain = {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "stretch",
    paddingLeft: nativeDefault.space.PX_16,
    paddingVertical,
  };
  return obj;
});
const hitSlop = { top: 16, bottom: 16, left: 16, right: 16 };
const androidRippleConfig = { borderless: true, radius: 16 };
let c18 = "add-to-category";
let c19 = "category-actions";
let obj2 = { flexShrink: 0, flexGrow: 0 };
let obj3 = {};
let merged = Object.assign(obj2);
let items = [{ rotate: "-90deg" }];
obj3.transform = items;
let obj4 = {};
let merged1 = Object.assign(obj2);
const size = fn(2);
let result = size.fileFinishedImporting("modules/channel_list_v2/native/items/RedesignCategory.tsx");

export const useCategoryStyles = styles;
export { renderCategoryItem };
export function useCategoryPressEvents(arg0, arg1) {
  closure_0 = arg0;
  closure_1 = arg1;
  const obj = { onPress: null, onLongPress: null };
  items = [arg0, arg1];
  obj.onPress = noop.useCallback(() => {
    const obj = CategoryCollapseActionCreators;
    if (importDefault) {
      obj.categoryExpand(channel);
    } else {
      obj.categoryCollapse(channel);
    }
  }, items);
  const items1 = [arg0];
  obj.onLongPress = noop.useCallback(
    () => openChannelLongPressActionSheet.openChannelLongPressActionSheet(channel),
    items1,
  );
  return obj;
}
export function CategoryChannel(channel) {
  channel = channel.channel;
  const tmp = styles();
  items = [CategoryCollapseStore, UserGuildSettingsStore];
  const stateFromStoresObject = channel(504).useStateFromStoresObject(items, () => ({
    collapsed: CategoryCollapseStore.isCollapsed(channel.id),
    muted: UserGuildSettingsStore.isChannelMuted(channel.getGuildId(), channel.id),
  }));
  const collapsed = stateFromStoresObject.collapsed;
  const id = channel.id;
  closure_129_0 = id;
  closure_129_1 = collapsed;
  const items1 = [id, collapsed];
  const items2 = [id];
  const callback = noop.useCallback(() => {
    const obj = CategoryCollapseActionCreators;
    if (importDefault) {
      obj.categoryExpand(channel);
    } else {
      obj.categoryCollapse(channel);
    }
  }, items1);
  const callback1 = noop.useCallback(
    () => openChannelLongPressActionSheet.openChannelLongPressActionSheet(channel),
    items2,
  );
  const tmp8 = useChannelNameDefault(channel);
  let obj = channel(504);
  const tmp10 = useFavoritesGuildCategoryFullNoticeDefault(channel, tmp8);
  const tmp11 = useFavoritesGuildCategoryLongPressDefault(channel);
  const obj2 = {
    name: tmp8,
    muted: stateFromStoresObject.muted,
    collapsed,
    onPress: callback,
    onLongPress: null,
    withMarginTop: null,
    styles: null,
    note: null,
    trailingAction: null,
    longPressAction: null,
  };
  let perform;
  if (tmp11 != null) {
    perform = tmp11.perform;
  }
  if (perform == null) {
    perform = callback1;
  }
  obj2.onLongPress = perform;
  obj2.withMarginTop = channel.withMarginTop;
  obj2.styles = tmp;
  let tmp13 = null;
  if (null != tmp10) {
    obj4 = { variant: "body-xs/medium", color: "text-muted", accessibilityLabel: null, children: null };
    ({ tooltip: obj3.accessibilityLabel, label: obj3.children } = tmp10);
    tmp13 = closure_12(tmp2(5707).Text, obj4);
  }
  obj2.note = tmp13;
  obj2.trailingAction = useFavoritesGuildCategoryAddActionDefault(channel);
  obj2.longPressAction = tmp11;
  const collapsed2 = obj2.collapsed;
  const merged = Object.assign(obj2, Object.assign({ collapsed: 0 }));
  colors = nativeDefault.colors;
  const obj7 = {};
  const merged1 = Object.assign(merged);
  obj7.icon = closure_12(channel(12798).ChevronSmallDownIcon, {
    size: "xxs",
    color: merged.muted ? colors.ICON_MUTED : colors.TEXT_SUBTLE,
    style: collapsed2 ? obj3 : obj4,
  });
  obj7.accessibilityState = { expanded: !collapsed2 };
  return renderCategoryItem(obj7);
}
export function RecentlyActiveCategory(guildId) {
  guildId = guildId.guildId;
  const tmp = styles();
  const tmp2 = guildId;
  items = [RecentlyActiveCollapseStore];
  const stateFromStores = guildId(504).useStateFromStores(items, () =>
    RecentlyActiveCollapseStore.isCollapsed(guildId),
  );
  const items1 = [guildId, stateFromStores];
  const obj2 = { name: null, collapsed: null, onPress: null, withMarginTop: null, styles: null };
  const callback = noop.useCallback(
    () => OptInChannelsActionCreators.setRecentlyActiveCollapsed(guildId, !stateFromStores),
    items1,
  );
  const intl = guildId(1113).intl;
  obj2.name = intl.string(guildId(1113).t.uZyspD);
  obj2.collapsed = stateFromStores;
  obj2.onPress = callback;
  obj2.withMarginTop = guildId.withMarginTop;
  obj2.styles = tmp;
  const collapsed = obj2.collapsed;
  const merged = Object.assign(obj2, Object.assign({ collapsed: 0 }));
  colors = stateFromStores(575).colors;
  obj3 = {};
  const merged1 = Object.assign(merged);
  obj3.icon = closure_12(tmp2(12798).ChevronSmallDownIcon, {
    size: "xxs",
    color: merged.muted ? colors.ICON_MUTED : colors.TEXT_SUBTLE,
    style: collapsed ? obj3 : obj4,
  });
  obj3.accessibilityState = { expanded: !collapsed };
  return renderCategoryItem(obj3);
}
export function SuggestedCategory(guildId) {
  guildId = guildId.guildId;
  const channelIds = guildId.channelIds;
  items = [guildId, channelIds];
  const obj = { name: null, onPress: null, withMarginTop: null, styles: null };
  const callback = noop.useCallback(() => {
    const obj2 = { key: "REDESIGN_SUGGESTED_CHANNELS_CLEAR", options: null, hasIcons: true };
    obj3 = { label: null, onPress: null, IconComponent: null };
    const intl = util.intl;
    obj3.label = intl.string(util.t.VkKicb);
    obj3.onPress = function onPress() {
      guildId(dependencyMap[24]).clearRecentChannels(closure_1_0, channelIds);
    };
    obj3.IconComponent = CircleXIcon.CircleXIcon;
    items = [obj3];
    obj2.options = items;
    const result = Sheet_showSimpleActionSheet.showSimpleActionSheet(obj2);
  }, items);
  let intl = guildId(1113).intl;
  obj.name = intl.string(guildId(1113).t.HbJ7eD);
  obj.onPress = callback;
  obj.withMarginTop = guildId.withMarginTop;
  obj.styles = styles();
  return renderCategoryItem(obj);
}
