// discord_app/modules/guild_settings/native/GuildSettingsModalChannels.tsx
import initialize from "../../../../discord_common/js/packages/flux/index.tsx";
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import utils_ColorUtils from "../../../../discord_common/js/shared/utils/ColorUtils.tsx";
import util from "../../../intl/index.native.tsx";
import native from "../../../design/void/native.tsx";
import useNavigation from "../../../design/components/Navigator/native/useNavigation.native.tsx";
import _modDef4991 from "ChannelReorder.messages.js";
import FavoritesUtils from "../../favorites/FavoritesUtils.tsx";
import PermissionUtilsAll from "../../../utils/PermissionUtils.tsx";
import shared from "../../../design/shared.tsx";
import AccessibilityAnnouncer2 from "../../../../discord_common/js/packages/design/components/AccessibilityAnnouncer/AccessibilityAnnouncer.android.tsx";
import AlertActionCreatorsDefault from "../../../actions/AlertActionCreators.tsx";
import setAccessibilityFocus from "../../a11y/native/setAccessibilityFocus.android.tsx";
import useFontScale from "../../screen/native/useFontScale.tsx";
import ToastActionCreatorsDefault from "../../toast/native/ToastActionCreators.tsx";
import GuildActionCreatorsDefault from "../../../actions/GuildActionCreators.tsx";
import Pressables from "../../../design/void/Pressables/native/Pressables.tsx";
import showSimpleActionSheet from "../../action_sheet/native/showSimpleActionSheet.tsx";
import HeaderActionButton from "../../../design/components/Navigator/native/HeaderActionButton.native.tsx";
import Form from "../../../design/void/Form/native/index.tsx";
import ChannelSettingsActionCreators from "../../../actions/ChannelSettingsActionCreators.tsx";
import AppChannelPermissionUtils from "../../app_channels/AppChannelPermissionUtils.tsx";
import _modDef12340 from "../../../../_runtime/metro/12340__.js";
import canManageChannelList from "../../channel_sorting/canManageChannelList.tsx";
import ChannelSortingUtils from "../../channel_sorting/ChannelSortingUtils.tsx";
import _modDef17480 from "../../../../_runtime/metro/17480__.js";
import GuildSettingsModalChannelsActionCreatorsDefault from "../GuildSettingsModalChannelsActionCreators.tsx";
import ChannelReorderActions from "ChannelReorderActions.tsx";
import _modDef18444 from "../../../../_runtime/metro/18444__.js";
import noop from "../../../../_runtime/metro/00019__.js";
import ChannelStore from "../../../stores/ChannelStore.tsx";
import GuildStore from "../../../stores/GuildStore.tsx";
import PermissionStore from "../../../stores/PermissionStore.tsx";
import RelationshipStore from "../../../stores/RelationshipStore.tsx";
import UserStore from "../../../stores/UserStore.tsx";
import GuildSettingsModalChannelsStore from "../GuildSettingsModalChannelsStore.tsx";
import TextStyles_mod from "../../rebrand/native/TextStyles.tsx";

const canManageChannelListDefault = canManageChannelList;

require = fn;
function ChannelItem(isFavoritesGuild) {
  ({ channelIconStyle, channel } = isFavoritesGuild);
  isFavoritesGuild = isFavoritesGuild.isFavoritesGuild;
  ({ sortingEnabled, onPress: importAll, sortHandlers, reorderActions } = isFavoritesGuild);
  const reorderRef = isFavoritesGuild.reorderRef;
  const onReorderMenuClose = isFavoritesGuild.onReorderMenuClose;
  ({ style, actionIconStyle, onReorderLayout } = isFavoritesGuild);
  const legacyClassComponentStyles = channel(reorderActions[10]).useLegacyClassComponentStyles(closure_18);
  let obj = channel(reorderActions[10]);
  let obj2 = channel(reorderActions[17]);
  items = [PermissionStore];
  const items1 = [channel, isFavoritesGuild];
  const stateFromStores = channel(reorderActions[22]).useStateFromStores(items, () => {
    if (isFavoritesGuild) {
      return isFavoritesGuild;
    } else {
      let guild_id = channel;
      if (null == channel.parent_id) {
        const obj2 = { guildId: null };
        guild_id = guild_id.guild_id;
        obj2.guildId = guild_id;
        let result = PermissionStore.canWithPartialContext(constants2.MANAGE_CHANNELS, obj2);
      } else {
        const obj = { channelId: guild_id.parent_id };
        result = PermissionStore.canWithPartialContext(constants2.MANAGE_CHANNELS, obj);
      }
    }
  }, items1);
  const obj3 = channel(reorderActions[22]);
  const channelIcon = channel(reorderActions[23]).getChannelIcon(channel);
  const tmpResult = channel(reorderActions[23]);
  const channelIconComponent = channel(reorderActions[23]).getChannelIconComponent(channel);
  const tmpResult7 = channel(reorderActions[23]);
  const channelName = channel(reorderActions[24]).computeChannelName(channel, UserStore, RelationshipStore);
  const obj4 = { ref: reorderRef, onLayout: onReorderLayout, onPress: null, accessibilityLabel: null, accessibilityRole: "button", underlayColor: null, style: null };
  let fn;
  if (null != reorderActions) {
    fn = () => {
      const obj2 = { name: channelName, options: null, returnRef: null, onClose: null };
      const obj = ChannelReorderActions;
      obj2.options = ChannelReorderActions.getReorderOptions(reorderActions);
      obj2.returnRef = reorderRef;
      obj2.onClose = onReorderMenuClose;
      return obj.openChannelReorderActionSheet(obj2);
    };
  }
  obj4.onPress = fn;
  obj4.accessibilityLabel = channelName;
  const tmp11 = channelName;
  const tmpResult8 = channel(reorderActions[24]);
  const tmpResult9 = channel(reorderActions[17]);
  const isThemeDarkResult = channel(reorderActions[17]).isThemeDark(obj2.useThemeContext().theme);
  const hex2rgb = channel(reorderActions[18]).hex2rgb;
  const unsafe_rawColors = isFavoritesGuild(reorderActions[12]).unsafe_rawColors;
  if (isThemeDarkResult) {
    let hex2rgbResult = hex2rgb(unsafe_rawColors.PRIMARY_700, 0.6);
    let tmp16 = tmp14;
  } else {
    hex2rgbResult = hex2rgb(unsafe_rawColors.PRIMARY_200, 0.6);
    tmp16 = tmp14;
  }
  obj4.underlayColor = hex2rgbResult;
  obj4.style = style;
  const merged = Object.assign(sortHandlers);
  if (null != reorderActions) {
    let reorderAccessibilityProps = channel(reorderActions[15]).getReorderAccessibilityProps(reorderActions);
    const tmpResult11 = channel(reorderActions[15]);
  } else {
    reorderAccessibilityProps = {};
  }
  const merged1 = Object.assign(reorderAccessibilityProps);
  const obj5 = { accessible: null == reorderActions, accessibilityElementsHidden: null != reorderActions, importantForAccessibility: null, style: null, children: null };
  let str = "auto";
  if (null != reorderActions) {
    str = "no-hide-descendants";
  }
  obj5.importantForAccessibility = str;
  let obj6 = null;
  if (sortingEnabled) {
    obj6 = null;
    if (!stateFromStores) {
      obj6 = { opacity: 0.3 };
    }
  }
  obj5.style = obj6;
  if (null != channelIconComponent) {
    const obj7 = { style: channelIconStyle, size: "sm" };
    let tmp10Result = closure_16(channelIconComponent, obj7);
  } else {
    const obj8 = { size: channel(reorderActions[20]).Icon.Sizes.SMALL_20, source: channelIcon, style: channelIconStyle };
    tmp10Result = closure_16(channel(reorderActions[19]).FormRow.Icon, obj8);
  }
  const obj9 = { leading: tmp10Result, style: legacyClassComponentStyles.formRowStyle, label: null, onPress: null, trailing: null, numberOfLines: null };
  const tmp19 = onReorderMenuClose;
  const tmp20 = null == reorderActions;
  const tmpResult10 = channel(reorderActions[18]);
  obj9.label = channel(reorderActions[24]).computeChannelName(channel, UserStore, RelationshipStore);
  let fn2;
  if (!sortingEnabled) {
    fn2 = () => importAll(channel.id);
  }
  obj9.onPress = fn2;
  let tmp10Result2 = null;
  if (stateFromStores) {
    tmp10Result2 = null;
    if (sortingEnabled) {
      const obj10 = { source: tmp16(reorderActions[21]), style: actionIconStyle };
      tmp10Result2 = closure_16(channel(reorderActions[19]).FormRow.Icon, obj10);
    }
  }
  obj9.trailing = tmp10Result2;
  let num3;
  if (sortingEnabled) {
    num3 = 1;
  }
  obj9.numberOfLines = num3;
  obj5.children = closure_16(channel(reorderActions[19]).FormRow, obj9);
  obj4.children = closure_16(tmp19, obj5);
  return closure_16(tmp11, obj4);
}
function CreateButton(guild) {
  guild = guild.guild;
  let bottom;
  const legacyClassComponentStyles = guild(5244).useLegacyClassComponentStyles(closure_18);
  bottom = bottom(1634)().bottom;
  items = [bottom];
  const memo = noop.useMemo(() => ({ bottom: 16 + bottom }), items);
  let tmp5 = null;
  if (PermissionStore.can(constants2.MANAGE_CHANNELS, guild)) {
    let obj2 = { style: null, children: null };
    const items1 = [legacyClassComponentStyles.floatingActionButtonContainer, memo];
    obj2.style = items1;
    let obj3 = { text: null, onPress: null, icon: null };
    let intl = tmp(1113).intl;
    obj3.text = intl.string(tmp(1113).t.CumH4u);
    obj3.onPress = function handlePressButton() {
      const obj2 = { key: "GuildSettingsChannelsCreate", header: null, options: null, hasIcons: false };
      const obj3 = { title: null };
      const intl = util.intl;
      obj3.title = intl.string(util.t.CumH4u);
      obj2.header = obj3;
      const obj4 = { label: null, onPress: null };
      const intl2 = util.intl;
      obj4.label = intl2.string(util.t.vHCZwr);
      obj4.onPress = function onPress() {
        bottom(9208).open(constants.GUILD_CATEGORY, user.id, null, null);
      };
      items = [obj4, ];
      const obj5 = { label: null, onPress: null };
      const intl3 = util.intl;
      obj5.label = intl3.string(util.t.GK18KJ);
      obj5.onPress = function onPress() {
        bottom(9208).open(null, user.id, null, null);
      };
      items[1] = obj5;
      obj2.options = items;
      const result = showSimpleActionSheet.showSimpleActionSheet(obj2);
    };
    obj3.icon = closure_16(tmp(9571).PlusSmallIcon, { color: "white" });
    obj2.children = closure_16(tmp(5776).Button, obj3);
    tmp5 = closure_16(closure_5, obj2);
  }
  return tmp5;
}
get_ActivityIndicator = fn(17);
({ View: hasOwnProperty, TouchableHighlight: closure_6, StyleSheet } = get_ActivityIndicator);
const Constants = fn(1071);
({ ChannelTypes: map1, Permissions: closure_14, Fonts, NULL_STRING_CHANNEL_ID: closure_15 } = Constants);
const jsxProd = fn(21);
({ jsx: closure_16, jsxs: closure_17 } = jsxProd);
const createStyles = fn(5244);
let obj2 = { headerRight: null, containerView: null, categoryText: null, categoryView: null, sortingCategoryView: null, edit: null, row: null, formRowStyle: null, dropHighlight: null, floatingActionButtonContainer: null };
let obj3 = {};
let TextStyles = TextStyles_mod;
let merged = Object.assign(TextStyles(Fonts.PRIMARY_SEMIBOLD, nativeDefault.colors.MOBILE_TEXT_HEADING_PRIMARY, 16));
obj3.textTransform = "capitalize";
obj2.headerRight = obj3;
obj2.containerView = { flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW };
let TextStyles = TextStyles_mod;
let merged1 = Object.assign(TextStyles(Fonts.DISPLAY_EXTRABOLD, nativeDefault.colors.TEXT_SUBTLE, 12, { uppercase: true }));
obj2.categoryText = {};
obj2.categoryView = { paddingTop: 36, paddingBottom: 8 };
obj2.sortingCategoryView = { paddingTop: 16 };
let TextStyles = TextStyles_mod;
const merged2 = Object.assign(TextStyles(Fonts.PRIMARY_SEMIBOLD, nativeDefault.colors.TEXT_SUBTLE, 14));
obj2.edit = {};
obj2.row = { marginTop: -StyleSheet.hairlineWidth };
obj2.formRowStyle = { paddingVertical: 12 };
let obj4 = { flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW };
let obj5 = {};
let obj6 = {};
obj2.dropHighlight = { backgroundColor: nativeDefault.unsafe_rawColors.GREEN_360, opacity: 0.3 };
obj2.floatingActionButtonContainer = { position: "absolute", bottom: 16, right: 0, left: 0, flexDirection: "row", justifyContent: "center" };
let closure_18 = createStyles.createLegacyClassComponentStyles(obj2);
const PureComponent = noop.PureComponent;
class Category extends PureComponent {
  constructor() {
    applyArgumentsResult = HermesBuiltin.applyArguments(new.target, new.target);
    closure_0 = applyArgumentsResult;
    applyArgumentsResult.handlePress = function handlePress() {
      const reorderActions = applyArgumentsResult.props.reorderActions;
      if (null != reorderActions) {
        const obj2 = { name: tmp2.name, options: null, returnRef: null, onClose: null };
        const obj = ChannelReorderActions;
        obj2.options = ChannelReorderActions.getReorderOptions(reorderActions);
        obj2.returnRef = tmp3;
        obj2.onClose = tmp.props.onReorderMenuClose;
        const result = obj.openChannelReorderActionSheet(obj2);
      }
    };
    return applyArgumentsResult;
  }
}
Category.prototype["render"] = function render() {
  const self = this;
  let tmp = closure_18(this.context);
  const props = this.props;
  const category = props.category;
  const onPress = props.onPress;
  const sortingEnabled = props.sortingEnabled;
  let sortHandlers = null;
  ({ editStyle, actionIconStyle } = props);
  if (sortingEnabled) {
    sortHandlers = self.props.sortHandlers;
  }
  let handlePress;
  if (null != self.props.reorderActions) {
    handlePress = self.handlePress;
  }
  const obj = { onPress: handlePress, ref: self.props.reorderRef, onLayout: self.props.onReorderLayout, accessibilityLabel: category.name, accessibilityRole: "button", accessibilityActions: null, onAccessibilityAction: null, underlayColor: null };
  const obj2 = { name: "activate", label: null };
  const intl = util.intl;
  obj2.label = intl.string(util.t.bt75uw);
  items = [obj2];
  obj.accessibilityActions = items;
  obj.onAccessibilityAction = function onAccessibilityAction(nativeEvent) {
    let tmp;
    if ("activate" === nativeEvent.nativeEvent.actionName) {
      let tmp2Result;
      if (onPress != null) {
        tmp2Result = tmp2(category.id);
      }
      tmp = tmp2Result;
    }
    return tmp;
  };
  const isThemeDarkResult = shared.isThemeDark(self.context.theme);
  const hex2rgb = utils_ColorUtils.hex2rgb;
  const unsafe_rawColors = nativeDefault.unsafe_rawColors;
  if (isThemeDarkResult) {
    let hex2rgbResult = hex2rgb(unsafe_rawColors.PRIMARY_700, 0.6);
    let tmp12 = importDefault;
  } else {
    hex2rgbResult = hex2rgb(unsafe_rawColors.PRIMARY_200, 0.6);
    tmp12 = importDefault;
  }
  obj.underlayColor = hex2rgbResult;
  const merged = Object.assign(sortHandlers);
  if (null != self.props.reorderActions) {
    let reorderAccessibilityProps = ChannelReorderActions.getReorderAccessibilityProps(self.props.reorderActions);
    const tmp6Result = ChannelReorderActions;
  } else {
    reorderAccessibilityProps = {};
  }
  const merged1 = Object.assign(reorderAccessibilityProps);
  const obj4 = { accessible: null == self.props.reorderActions, accessibilityElementsHidden: null != self.props.reorderActions, importantForAccessibility: null, children: null };
  let str = "auto";
  if (null != self.props.reorderActions) {
    str = "no-hide-descendants";
  }
  obj4.importantForAccessibility = str;
  const obj5 = { title: category.name, numberOfLines: 1, textStyle: tmp.categoryText, viewStyle: null, icon: null };
  const items1 = [tmp.categoryView, ];
  let sortingCategoryView = null;
  if (sortingEnabled) {
    sortingCategoryView = tmp.sortingCategoryView;
  }
  items1[1] = sortingCategoryView;
  obj5.viewStyle = items1;
  if (null != onPress) {
    const obj6 = {
      style: editStyle,
      onPress() {
          return onPress(category.id);
        }
    };
    let tmp3Result = closure_1_16(SectionEditAction, obj6);
  } else {
    tmp3Result = null;
    if (null != sortHandlers) {
      const obj7 = { source: tmp12(18442), style: actionIconStyle };
      tmp3Result = closure_1_16(native.Icon, obj7);
    }
  }
  obj5.icon = tmp3Result;
  obj4.children = closure_1_16(Form.FormTitle, obj5);
  obj.children = closure_1_16(hasOwnProperty, obj4);
  return closure_1_16(timestampProducer, obj);
};
Category.contextType = fn(5304).ThemeContext;
const PureComponent2 = noop.PureComponent;
class SectionEditAction extends PureComponent2 {
}
SectionEditAction.prototype["render"] = function render() {
  ({ style, onPress } = this.props);
  const obj = { accessibilityRole: "button", onPress, children: null };
  const obj2 = { style, children: null };
  const intl = util.intl;
  obj2.children = intl.string(util.t.bt75uw);
  obj.children = closure_1_16(native.LegacyText, obj2);
  return closure_1_16(Pressables.PressableOpacity, obj);
};
SectionEditAction.contextType = fn(5304).ThemeContext;
const PureComponent3 = noop.PureComponent;
class GuildSettingsModalChannels extends PureComponent3 {
  constructor() {
    applyArgumentsResult = HermesBuiltin.applyArguments(new.target, new.target);
    closure_0 = applyArgumentsResult;
    applyArgumentsResult.state = { hovering: null };
    applyArgumentsResult.listRef = closure_4.createRef();
    applyArgumentsResult.unmounted = false;
    applyArgumentsResult.permissionSyncPending = false;
    applyArgumentsResult.focusPendingRow = function focusPendingRow(pendingFocusId) {
      if (applyArgumentsResult.pendingFocusId === pendingFocusId) {
        if (applyArgumentsResult.props.channels === GuildSettingsModalChannelsStore.channels) {
          const reorderRef = applyArgumentsResult.getReorderRef(pendingFocusId);
          if (null != reorderRef.current) {
            const _clearTimeout = clearTimeout;
            clearTimeout(applyArgumentsResult.focusTimer);
            applyArgumentsResult.pendingFocusId = undefined;
            const obj3 = { ref: reorderRef };
            const result = setAccessibilityFocus.setAccessibilityFocus(obj3);
          }
        }
      }
    };
    applyArgumentsResult.handleViewableItemsChanged = function handleViewableItemsChanged(viewableItems) {
      viewableItems = viewableItems.viewableItems;
      const pendingFocusId = applyArgumentsResult.pendingFocusId;
      if (tmp) {
        applyArgumentsResult.focusPendingRow(pendingFocusId);
      }
      tmp = null != pendingFocusId && viewableItems.some((key) => key.key === pendingFocusId && key.isViewable);
    };
    applyArgumentsResult.revealPendingRow = function revealPendingRow() {
      if (null != pendingFocusId.pendingFocusId) {
        if (obj.props.channels === GuildSettingsModalChannelsStore.channels) {
          pendingFocusId = obj.pendingFocusId;
          const channels = obj.props.channels;
          const current = obj.listRef.current;
          const current2 = obj.getReorderRef(pendingFocusId).current;
          let scrollResponder;
          if (current != null) {
            scrollResponder = current.getScrollResponder();
          }
          if (scrollResponder != null) {
            const innerViewRef = scrollResponder.getInnerViewRef();
          }
          if (null != current2) {
            if (null != innerViewRef) {
              current2.measureLayout(innerViewRef, (arg0, y) => {
                let tmp = applyArgumentsResult.pendingFocusId === pendingFocusId;
                if (tmp) {
                  tmp = applyArgumentsResult.props.channels === channels;
                }
                if (tmp) {
                  if (current != null) {
                    const obj2 = { y, animated: false };
                    current.scrollTo(obj2);
                  }
                  if (scrollResponder != null) {
                    const nativeScrollRef = scrollResponder.getNativeScrollRef();
                    if (nativeScrollRef != null) {
                      nativeScrollRef.measureInWindow((arg0, arg1, arg2, arg3) => {
                        closure_0 = arg1;
                        closure_1 = arg3;
                        closure_3.measureInWindow((arg0, arg1, arg2, arg3) => {
                          let tmp = pendingFocusId.props.channels === channels;
                          if (tmp) {
                            tmp = closure_1 > 0;
                          }
                          if (tmp) {
                            tmp = arg3 > 0;
                          }
                          if (tmp) {
                            tmp = arg1 >= closure_0;
                          }
                          if (tmp) {
                            tmp = arg1 + arg3 <= closure_0 + closure_1;
                          }
                          if (tmp) {
                            pendingFocusId.focusPendingRow(closure_2_0);
                          }
                        });
                      });
                    }
                  }
                }
              });
            }
          }
          if (current != null) {
            current.scrollToChannel(pendingFocusId);
          }
        }
      }
    };
    applyArgumentsResult.handleReorderLayout = function handleReorderLayout(id) {
      if (applyArgumentsResult.pendingFocusId === id) {
        applyArgumentsResult.revealPendingRow();
      }
    };
    applyArgumentsResult.scheduleFeedback = function scheduleFeedback(id, intl) {
      if (!applyArgumentsResult.unmounted) {
        const AccessibilityAnnouncer = AccessibilityAnnouncer2.AccessibilityAnnouncer;
        AccessibilityAnnouncer.announce(intl, "polite");
        applyArgumentsResult.scheduleReorderFocus(id);
      }
    };
    applyArgumentsResult.scheduleReorderFocus = function scheduleReorderFocus(id) {
      if (!tmp2) {
        const _clearTimeout = clearTimeout;
        clearTimeout(tmp.focusTimer);
        tmp.pendingFocusId = undefined;
        let _setTimeout = setTimeout;
        tmp.focusTimer = setTimeout(() => {
          if (obj.getIsScreenReaderEnabled()) {
            pendingFocusId.pendingFocusId = pendingFocusId;
            pendingFocusId = function retry() {

            };
            pendingFocusId = 10;
            if (pendingFocusId.pendingFocusId === pendingFocusId) {
              const _setTimeout = setTimeout;
              obj2.focusTimer = setTimeout(() => {
                if (typeof closure_2_0 === "function") {
                  diff = tmp - 1;
                  if (closure_2_0.pendingFocusId === closure_1_0) {
                    if (0 < diff) {
                      let _setTimeout = setTimeout;
                      closure_2_0.focusTimer = setTimeout(() => {
                        if (typeof closure_2_0 === "function") {
                          diff = tmp - 1;
                          if (closure_2_0.pendingFocusId === closure_1_0) {
                            if (0 < diff) {
                              let _setTimeout = setTimeout;
                              closure_2_0.focusTimer = setTimeout(() => {
                                if (typeof closure_2_0 === "function") {
                                  diff = tmp - 1;
                                  if (closure_2_0.pendingFocusId === closure_1_0) {
                                    if (0 < diff) {
                                      let _setTimeout = setTimeout;
                                      closure_2_0.focusTimer = setTimeout(/* F146308 */ function() { ... }, 100);
                                    }
                                    closure_2_0.revealPendingRow();
                                  }
                                } else {
                                  throw new TypeError("Trying to call a non-function");
                                }
                              }, 100);
                            }
                            closure_2_0.revealPendingRow();
                          }
                        } else {
                          throw new TypeError("Trying to call a non-function");
                        }
                      }, 100);
                    }
                    closure_2_0.revealPendingRow();
                  }
                } else {
                  throw new TypeError("Trying to call a non-function");
                }
              }, 100);
              obj2.revealPendingRow();
            }
          }
        }, 300);
      }
    };
    applyArgumentsResult.announceMove = function announceMove(order) {
      const channels = GuildSettingsModalChannelsStore.channels;
      const localChannel = GuildSettingsModalChannelsStore.getLocalChannel(order);
      if (null != localChannel) {
        if (null != channels) {
          let tmp10 = require;
          let computeChannelName = dependencyMap;
          const channelMovePosition = ChannelSortingUtils.getChannelMovePosition(localChannel, channels);
          const parentId = channelMovePosition.parentId;
          const _categories = channels._categories;
          ({ position, count } = channelMovePosition);
          const found = _categories.find((channel) => {
            let tmp = parentId;
            if (parentId == null) {
              tmp = closure_2_15;
            }
            return channel.channel.id === tmp;
          });
          channel = undefined;
          if (found != null) {
            channel = found.channel;
          }
          const intl = tmp10(1113).intl;
          const tmp5 = _modDef4991;
          let obj = { name: null, category: null, position: null, count: null };
          const isCategoryResult = localChannel.isCategory();
          const tmp6 = localChannel.isCategory() ? tmp5.pFQlDd : tmp5["4nn94X"];
          obj.name = tmp10(5858).computeChannelName(localChannel, UserStore, RelationshipStore);
          if (null != channel) {
            tmp10 = tmp10(5858);
            computeChannelName = tmp10.computeChannelName;
            let channelName = computeChannelName(channel, UserStore, RelationshipStore);
          } else {
            const intl2 = tmp10(1113).intl;
            channelName = intl2.string(tmp10(1113).t.GSfOoo);
          }
          obj.category = channelName;
          obj.position = position;
          obj.count = count;
          obj = applyArgumentsResult.scheduleFeedback(order, intl.formatToPlainString(tmp6, obj));
          const tmp10Result = tmp10(5858);
        }
      }
    };
    applyArgumentsResult.renderActiveDivider = function renderActiveDivider(height, order, order) {
      const props = applyArgumentsResult.props;
      ({ order, channelList, guild } = props);
      if (null != props.sortingType) {
        if (null != order) {
          if (null != channelList) {
            const localChannel = GuildSettingsModalChannelsStore.getLocalChannel(order);
            let localChannel1 = null;
            if (null != order) {
              localChannel1 = GuildSettingsModalChannelsStore.getLocalChannel(order);
            }
            let num = -1;
            if (null != order) {
              num = order.indexOf(order);
            }
            const index = order.indexOf(order);
            const obj = ChannelSortingUtils;
            const dropData = obj.getDropData(localChannel1, num, localChannel, index, channelList);
            let tmp12 = null != dropData;
            if (tmp12) {
              const isFavoritesGuildIdResult = FavoritesUtils.isFavoritesGuildId(guild.id);
              if (isFavoritesGuildIdResult) {
                tmp12 = isFavoritesGuildIdResult;
              } else if (null == dropData.parentId) {
                let canResult = PermissionStore.can(constants2.MANAGE_CHANNELS, guild);
              } else {
                canResult = PermissionStore.can(constants2.MANAGE_CHANNELS, ChannelStore.getChannel(dropData.parentId));
              }
              const tmp4Result = FavoritesUtils;
            }
            let tmp21 = null;
            if (tmp12) {
              const obj2 = { style: null };
              items = [tmp.dropHighlight, ];
              const obj3 = { height };
              items[1] = obj3;
              obj2.style = items;
              tmp21 = closure_2_16(hasOwnProperty, obj2);
            }
            return tmp21;
          }
        }
      }
      return null;
    };
    applyArgumentsResult.renderSectionHeader = function renderSectionHeader(section) {
      const id = section.section.category.id;
      let flag = arg1;
      if (arg1 === undefined) {
        flag = false;
      }
      let localChannel;
      const props = localChannel.props;
      const sortingType = props.sortingType;
      localChannel = null;
      if ("null" !== id) {
        localChannel = GuildSettingsModalChannelsStore.getLocalChannel(id);
      }
      if (null != localChannel) {
        const obj2 = { category: localChannel, reorderRef: null, onReorderLayout: null, onReorderMenuClose: null, reorderActions: null, sortingEnabled: null, editStyle: null, onPress: null };
        let reorderRef;
        if (!flag) {
          reorderRef = obj.getReorderRef(localChannel.id);
        }
        obj2.reorderRef = reorderRef;
        let fn;
        if (!flag) {
          fn = () => applyArgumentsResult.handleReorderLayout(localChannel.id);
        }
        obj2.onReorderLayout = fn;
        obj2.onReorderMenuClose = function onReorderMenuClose() {
          return applyArgumentsResult.scheduleReorderFocus(localChannel.id);
        };
        let hasItem;
        if (sortingType != null) {
          hasItem = sortingType.has(constants.GUILD_CATEGORY);
        }
        let reorderActions;
        if (hasItem) {
          reorderActions = obj.getReorderActions(localChannel);
        }
        obj2.reorderActions = reorderActions;
        let hasItem1 = null != sortingType;
        if (hasItem1) {
          hasItem1 = sortingType.has(constants.GUILD_CATEGORY);
        }
        obj2.sortingEnabled = hasItem1;
        obj2.editStyle = tmp.edit;
        let handleChannelPress;
        if (null == sortingType) {
          handleChannelPress = obj.handleChannelPress;
        }
        obj2.onPress = handleChannelPress;
        let tmp4Result = closure_1_16(Category, obj2);
      } else {
        let obj3 = null;
        if (null == sortingType) {
          obj3 = null;
          if (props.channels.null.length > 0) {
            obj3 = { marginTop: 36 };
          }
        }
        const obj4 = { style: obj3 };
        tmp4Result = closure_1_16(closure_1_5, obj4);
      }
      return tmp4Result;
    };
    applyArgumentsResult.renderItem = function renderItem(item) {
      item = item.item;
      channel = item.channel;
      const sortingType = item.sortingType;
      let flag = arg1;
      if (arg1 === undefined) {
        flag = false;
      }
      if (null != channel) {
        const obj2 = { channel, reorderRef: null, onReorderLayout: null, onReorderMenuClose: null, reorderActions: null, isFavoritesGuild: null, sortingEnabled: null, onPress: null, style: null };
        let reorderRef;
        if (!flag) {
          reorderRef = obj.getReorderRef(channel.id);
        }
        obj2.reorderRef = reorderRef;
        let fn;
        if (!flag) {
          fn = () => applyArgumentsResult.handleReorderLayout(channel.id);
        }
        obj2.onReorderLayout = fn;
        obj2.onReorderMenuClose = function onReorderMenuClose() {
          return applyArgumentsResult.scheduleReorderFocus(channel.id);
        };
        let reorderActions;
        if (null != sortingType) {
          reorderActions = obj.getReorderActions(channel);
        }
        obj2.reorderActions = reorderActions;
        obj2.isFavoritesGuild = applyArgumentsResult(5118).isFavoritesGuildId(obj.props.guild.id);
        obj2.sortingEnabled = null != sortingType;
        obj2.onPress = obj.handleChannelPress;
        obj2.style = tmp.row;
        let tmp5Result = closure_1_16(ChannelItem, obj2);
        const obj3 = applyArgumentsResult(5118);
      } else {
        tmp5Result = closure_1_16(closure_1_5, {});
      }
      return tmp5Result;
    };
    applyArgumentsResult.handleHoverChange = function handleHoverChange(hovering) {
      applyArgumentsResult.setState({ hovering });
    };
    applyArgumentsResult.handleSortStart = function handleSortStart() {
      items = [];
      if (PermissionStore.can(constants2.MANAGE_CHANNELS, applyArgumentsResult.props.guild)) {
        const obj = { label: null, icon: null, onPress: null };
        const intl = util.intl;
        obj.label = intl.string(util.t.ffgJrs);
        obj.icon = _modDef18444;
        obj.onPress = function onPress() {
          closure_1_1(18438).startReordering(constants.GUILD_CATEGORY);
        };
        items.push(obj);
      }
      const obj2 = { label: null, icon: null, onPress: null };
      const intl2 = util.intl;
      obj2.label = intl2.string(util.t.nIfr0Y);
      obj2.icon = _modDef12340;
      obj2.onPress = function onPress() {
        closure_1_1(18438).startReordering(constants.GUILD_TEXT, constants.GUILD_ANNOUNCEMENT, constants.GUILD_FORUM, constants.GUILD_MEDIA, constants.GUILD_APP);
      };
      items.push(obj2);
      const obj3 = { label: null, icon: null, onPress: null };
      const intl3 = util.intl;
      obj3.label = intl3.string(util.t.CYnO4s);
      obj3.icon = _modDef17480;
      obj3.onPress = function onPress() {
        closure_1_1(18438).startReordering(constants.GUILD_VOICE, constants.GUILD_STAGE_VOICE);
      };
      items.push(obj3);
      const obj5 = { key: "GuildSettingsChannelsSort", header: null, options: null, hasIcons: true };
      const obj6 = { title: null };
      const intl4 = util.intl;
      obj6.title = intl4.string(util.t["0dOFq+"]);
      obj5.header = obj6;
      obj5.options = items;
      const result = showSimpleActionSheet.showSimpleActionSheet(obj5);
    };
    applyArgumentsResult.handleDrop = function handleDrop(arg0) {
      const props = applyArgumentsResult.props;
      ({ order, guild } = props);
      const localChannel = GuildSettingsModalChannelsStore.getLocalChannel(order[arg0.from]);
      const localChannel1 = GuildSettingsModalChannelsStore.getLocalChannel(order[arg0.to]);
      const dropData = ChannelSortingUtils.getDropData(localChannel, arg0.from, localChannel1, arg0.to, props.channelList);
      if (null != dropData) {
        if (localChannel1 !== localChannel) {
          if (null != localChannel) {
            if (null != localChannel1) {
              let tmp14 = null != dropData;
              if (tmp14) {
                const isFavoritesGuildIdResult = FavoritesUtils.isFavoritesGuildId(guild.id);
                if (isFavoritesGuildIdResult) {
                  tmp14 = isFavoritesGuildIdResult;
                } else if (null == dropData.parentId) {
                  let canResult = PermissionStore.can(constants2.MANAGE_CHANNELS, guild);
                } else {
                  canResult = PermissionStore.can(constants2.MANAGE_CHANNELS, ChannelStore.getChannel(dropData.parentId));
                }
                const tmp3Result = FavoritesUtils;
              }
              if (tmp14) {
                const channels = GuildSettingsModalChannelsStore.channels;
                if (null != channels) {
                  let localChannel2 = null;
                  if (null != dropData.referenceId) {
                    localChannel2 = GuildSettingsModalChannelsStore.getLocalChannel(dropData.referenceId);
                  }
                  let parentId = dropData.parentId;
                  if (parentId == null) {
                    parentId = null;
                  }
                  const tmp3Result2 = ChannelSortingUtils;
                  return applyArgumentsResult.applyMove(localChannel, parentId, tmp3Result2.getChannelMoveUpdates(localChannel, localChannel2, dropData.parentId, channels), channels);
                }
              }
            }
          }
        }
      }
    };
    map = new Map();
    applyArgumentsResult.reorderRefs = map;
    applyArgumentsResult.getReorderRef = function getReorderRef(id) {
      const reorderRefs = applyArgumentsResult.reorderRefs;
      value = reorderRefs.get(id);
      if (null == value) {
        const ref = noop.createRef();
        const reorderRefs2 = applyArgumentsResult.reorderRefs;
        const result = reorderRefs2.set(id, ref);
        value = ref;
      }
      return value;
    };
    applyArgumentsResult.canMove = function canMove(parent_id) {
      closure_0 = parent_id;
      if (channels === undefined) {
        channels = GuildSettingsModalChannelsStore.channels;
      }
      const guild = applyArgumentsResult.props.guild;
      if (null == channels) {
        return false;
      } else {
        if (obj2.isFavoritesGuildId(guild.id)) {
          return true;
        } else {
          let tmp2 = null;
          if (null != parent_id) {
            const _categories = channels._categories;
            const found = _categories.find((channel) => channel.channel.id === closure_0);
            channel = undefined;
            if (found != null) {
              channel = found.channel;
            }
            tmp2 = channel;
          }
          let tmp5 = null == parent_id || null != tmp2;
          if (tmp5) {
            let canViewChannelListResult = canManageChannelList.canViewChannelList(tmp2);
            if (canViewChannelListResult) {
              canViewChannelListResult = canManageChannelListDefault(tmp2, guild);
            }
            tmp5 = canViewChannelListResult;
            const tmp8Result = canManageChannelList;
          }
          return tmp5;
        }
        obj2 = FavoritesUtils;
      }
    };
    applyArgumentsResult.getDestinations = function getDestinations(localChannel, channels) {
      closure_1 = channels;
      const _categories = channels._categories;
      return _categories.filter((channel) => {
        channel = channel.channel;
        let id = null;
        if (channel.id !== colors) {
          id = channel.id;
        }
        parent_id = localChannel.parent_id;
        if (parent_id == null) {
          parent_id = null;
        }
        let canMoveResult = id !== parent_id;
        if (canMoveResult) {
          canMoveResult = applyArgumentsResult.canMove(id, closure_1);
        }
        return canMoveResult;
      });
    };
    applyArgumentsResult.getReorderActions = function getReorderActions(channel) {
      let tmp = null;
      if (!channel.isCategory()) {
        parent_id = channel.parent_id;
        if (parent_id == null) {
          parent_id = null;
        }
        tmp = parent_id;
      }
      if (channel.canMove(tmp)) {
        const reorderSiblings = applyArgumentsResult(13893).getReorderSiblings(channel, obj.props.channels);
        const findIndexResult = reorderSiblings.findIndex((channel) => channel.channel.id === user.id);
        let fn;
        if (findIndexResult > 0) {
          fn = () => applyArgumentsResult.handleStep(user.id, -1);
        }
        const obj3 = { moveUp: fn, moveDown: null, moveToCategory: null };
        let fn2;
        if (findIndexResult >= 0) {
          if (findIndexResult < reorderSiblings.length - 1) {
            fn2 = () => applyArgumentsResult.handleStep(user.id, 1);
          }
        }
        obj3.moveDown = fn2;
        let fn3;
        if (!channel.isCategory()) {
          if (obj.getDestinations(channel, obj.props.channels).length > 0) {
            fn3 = () => applyArgumentsResult.handleChooseCategory(user.id);
          }
        }
        obj3.moveToCategory = fn3;
        return obj3;
      } else {
        return {};
      }
    };
    applyArgumentsResult.handleStep = function handleStep(order, arg1) {
      const channels = GuildSettingsModalChannelsStore.channels;
      const localChannel = GuildSettingsModalChannelsStore.getLocalChannel(order);
      if (null != localChannel) {
        if (null != channels) {
          parent_id = localChannel.parent_id;
          if (parent_id == null) {
            parent_id = null;
          }
          return applyArgumentsResult.applyMove(localChannel, parent_id, ChannelSortingUtils.getChannelStepUpdates(localChannel, channels, arg1), channels);
        }
      }
    };
    applyArgumentsResult.handleChooseCategory = function handleChooseCategory(id) {
      let channels = GuildSettingsModalChannelsStore.channels;
      let localChannel = GuildSettingsModalChannelsStore.getLocalChannel(id);
      if (tmp2) {
        const obj2 = { key: null, name: null, title: null, returnRef: null, onClose: null, options: null };
        const _HermesInternal = HermesInternal;
        obj2.key = "ChannelReorderCategory-" + id;
        let obj = applyArgumentsResult(18440);
        obj2.name = applyArgumentsResult(5858).computeChannelName(localChannel, UserStore, RelationshipStore);
        const intl = applyArgumentsResult(1113).intl;
        obj2.title = intl.string(_modDef4991.FINzph);
        obj2.returnRef = applyArgumentsResult.getReorderRef(id);
        obj2.onClose = function onClose() {
          return applyArgumentsResult.scheduleReorderFocus(closure_0);
        };
        const destinations = applyArgumentsResult.getDestinations(localChannel, channels);
        obj2.options = destinations.map((channel) => {
          channel = channel.channel;
          let obj = {
            name: channel.id,
            label: applyArgumentsResult(5858).computeChannelName(channel, UserStore, RelationshipStore),
            action() {
              const channels = GuildSettingsModalChannelsStore.channels;
              const localChannel = GuildSettingsModalChannelsStore.getLocalChannel(closure_0);
              if (null != localChannel) {
                if (null != channels) {
                  id = null;
                  if (channel.id !== colors) {
                    id = channel.id;
                  }
                  const obj = ChannelSortingUtils;
                  return applyArgumentsResult.applyMove(localChannel, id, obj.getChannelPlacementUpdates(localChannel, channels, channel.id, "last"), channels);
                }
              }
            }
          };
          return obj;
        });
        const result = obj.openChannelReorderActionSheet(obj2);
        const obj3 = applyArgumentsResult(5858);
      }
      tmp2 = null != localChannel && null != channels;
    };
    applyArgumentsResult.applyMove = function applyMove(localChannel, id, channelMoveUpdates, channels) {
      const guild = applyArgumentsResult.props.guild;
      if (0 !== channelMoveUpdates.length) {
        let tmp2 = null;
        if (!localChannel.isCategory()) {
          parent_id = localChannel.parent_id;
          if (parent_id == null) {
            parent_id = null;
          }
          tmp2 = parent_id;
        }
        if (obj.canMove(tmp2, channels)) {
          if (obj.canMove(id, channels)) {
            if (obj2.isFavoritesGuildId(guild.id)) {
              GuildSettingsModalChannelsActionCreatorsDefault.localChannelUpdate(channelMoveUpdates);
              obj.announceMove(localChannel.id);
              const result = tmp5(10802).updateFavoriteChannels(channelMoveUpdates);
              const tmp5Result = tmp5(10802);
            } else {
              const found = channelMoveUpdates.filter((id) => {
                channel = ChannelStore.getChannel(id.id);
                if (null == channel) {
                  return false;
                } else {
                  const channel1 = ChannelStore.getChannel(channel.parent_id);
                  if (channel.type !== constants.GUILD_CATEGORY) {
                    if (null != channel1) {
                      let canResult = PermissionStore.can(constants2.MANAGE_CHANNELS, channel1);
                    }
                    return canResult;
                  }
                  canResult = PermissionStore.can(constants2.MANAGE_CHANNELS, guild);
                }
              });
              if (localChannel.parent_id !== id) {
                const found1 = found.find((id) => {
                  if (id.id !== localChannel.id) {
                    return false;
                  } else {
                    channel = ChannelStore.getChannel(id.parent_id);
                    if (null != channel) {
                      if (PermissionStore.can(constants2.MANAGE_ROLES, localChannel)) {
                        if (PermissionStore.can(constants2.MANAGE_ROLES, channel)) {
                          const appChannelBotUserId = AppChannelPermissionUtils.getAppChannelBotUserId(localChannel);
                          const areChannelsLockedResult = PermissionUtilsAll.areChannelsLocked(localChannel, channel, appChannelBotUserId);
                          let areChannelsLockedResult1 = PermissionUtilsAll.areChannelsLocked(localChannel, ChannelStore.getChannel(localChannel.parent_id), appChannelBotUserId);
                          let tmp9 = null == localChannel.parent_id && !areChannelsLockedResult;
                          if (!tmp9) {
                            if (areChannelsLockedResult1) {
                              areChannelsLockedResult1 = !areChannelsLockedResult;
                            }
                            tmp9 = areChannelsLockedResult1;
                          }
                          if (tmp9) {
                            closure_2 = id;
                          }
                          return true;
                        }
                      }
                    }
                    return true;
                  }
                });
              }
              function save() {

              }
              if (null == parent_id) {
                GuildSettingsModalChannelsActionCreatorsDefault.localChannelUpdate(found);
                obj.announceMove(localChannel.id);
                GuildActionCreatorsDefault.batchChannelUpdate(guild.id, found).catch(() => {
                  if (!unmounted.unmounted) {
                    if (obj.isAndroid()) {
                      if (tmp2Result.getIsScreenReaderEnabled()) {
                        const _clearTimeout = clearTimeout;
                        function showToast() {
                          const obj2 = { text: null, variant: "critical" };
                          const intl = closure_0(found[16]).intl;
                          const obj3 = { name: null };
                          const obj = guild(found[49]);
                          obj3.name = closure_0(found[24]).computeChannelName(unmounted, closure_3_11, closure_3_10);
                          obj2.text = intl.formatToPlainString(guild(found[35])["bH+Fhl"], obj3);
                          return obj.open("CHANNEL_REORDER_FAILED", obj2);
                        }
                        clearTimeout(unmounted.failureToastTimer);
                        const _setTimeout = setTimeout;
                        unmounted.failureToastTimer = setTimeout(showToast, 1500);
                      }
                      tmp2Result = applyArgumentsResult(5745);
                    }
                    obj = applyArgumentsResult(1381);
                    let obj2 = { text: null, variant: "critical" };
                    let intl = applyArgumentsResult(1113).intl;
                    const obj4 = { name: null };
                    let obj3 = ToastActionCreatorsDefault;
                    obj4.name = applyArgumentsResult(5858).computeChannelName(closure_1_0, UserStore, RelationshipStore);
                    obj2.text = intl.formatToPlainString(_modDef4991["bH+Fhl"], obj4);
                    obj3.open("CHANNEL_REORDER_FAILED", obj2);
                    const tmp2Result2 = applyArgumentsResult(5858);
                  }
                });
                let batchChannelUpdateResult = GuildActionCreatorsDefault.batchChannelUpdate(guild.id, found);
              } else {
                channel = channel.getChannel(parent_id.parent_id);
                obj.permissionSyncPending = true;
                let _clearTimeout = clearTimeout;
                clearTimeout(obj.focusTimer);
                obj.pendingFocusId = undefined;
                function finish() {
                  applyArgumentsResult.permissionSyncPending = false;
                  if (typeof save === "function") {
                    GuildSettingsModalChannelsActionCreatorsDefault.localChannelUpdate(found);
                    applyArgumentsResult.announceMove(localChannel.id);
                    GuildActionCreatorsDefault.batchChannelUpdate(guild.id, found).catch(() => {
                      if (!unmounted.unmounted) {
                        if (obj.isAndroid()) {
                          if (tmp2Result.getIsScreenReaderEnabled()) {
                            const _clearTimeout = clearTimeout;
                            function showToast() {
                              const obj2 = { text: null, variant: "critical" };
                              const intl = closure_0(found[16]).intl;
                              const obj3 = { name: null };
                              const obj = guild(found[49]);
                              obj3.name = closure_0(found[24]).computeChannelName(unmounted, closure_3_11, closure_3_10);
                              obj2.text = intl.formatToPlainString(guild(found[35])["bH+Fhl"], obj3);
                              return obj.open("CHANNEL_REORDER_FAILED", obj2);
                            }
                            clearTimeout(unmounted.failureToastTimer);
                            const _setTimeout = setTimeout;
                            unmounted.failureToastTimer = setTimeout(showToast, 1500);
                          }
                          tmp2Result = applyArgumentsResult(5745);
                        }
                        obj = applyArgumentsResult(1381);
                        let obj2 = { text: null, variant: "critical" };
                        let intl = applyArgumentsResult(1113).intl;
                        const obj4 = { name: null };
                        let obj3 = ToastActionCreatorsDefault;
                        obj4.name = applyArgumentsResult(5858).computeChannelName(closure_1_0, UserStore, RelationshipStore);
                        obj2.text = intl.formatToPlainString(_modDef4991["bH+Fhl"], obj4);
                        obj3.open("CHANNEL_REORDER_FAILED", obj2);
                        const tmp2Result2 = applyArgumentsResult(5858);
                      }
                    });
                    const batchChannelUpdateResult = GuildActionCreatorsDefault.batchChannelUpdate(guild.id, found);
                  } else {
                    throw new TypeError("Trying to call a non-function");
                  }
                }
                let obj3 = { title: null, body: null, confirmText: null, cancelText: null, onConfirm: null, onCancel: null, isDismissable: false };
                const intl3 = tmp5(1113).intl;
                obj3.title = intl3.string(tmp5(1113).t.YWMtRe);
                const intl4 = tmp5(1113).intl;
                const obj7 = { channelName: null, categoryName: null };
                const tmp5Result3 = tmp5(5858);
                obj7.channelName = tmp5Result3.computeChannelName(localChannel, UserStore, RelationshipStore, true);
                let str = "";
                if (null != channel) {
                  str = tmp5(5858).computeChannelName(channel, UserStore, RelationshipStore);
                  const tmp5Result4 = tmp5(5858);
                }
                obj7.categoryName = str;
                obj3.body = intl4.format(tmp5(1113).t["iKW+jY"], obj7);
                let intl = tmp5(1113).intl;
                obj3.confirmText = intl.string(tmp5(1113).t.eW8Gy4);
                const intl2 = tmp5(1113).intl;
                obj3.cancelText = intl2.string(tmp5(1113).t.s4uM3b);
                obj3.onConfirm = function onConfirm() {
                  closure_2.lock_permissions = true;
                  if (typeof finish === "function") {
                    applyArgumentsResult.permissionSyncPending = false;
                    if (typeof save === "function") {
                      GuildSettingsModalChannelsActionCreatorsDefault.localChannelUpdate(found);
                      applyArgumentsResult.announceMove(localChannel.id);
                      GuildActionCreatorsDefault.batchChannelUpdate(guild.id, found).catch(() => {
                        if (!unmounted.unmounted) {
                          if (obj.isAndroid()) {
                            if (tmp2Result.getIsScreenReaderEnabled()) {
                              const _clearTimeout = clearTimeout;
                              function showToast() {
                                const obj2 = { text: null, variant: "critical" };
                                const intl = closure_0(found[16]).intl;
                                const obj3 = { name: null };
                                const obj = guild(found[49]);
                                obj3.name = closure_0(found[24]).computeChannelName(unmounted, closure_3_11, closure_3_10);
                                obj2.text = intl.formatToPlainString(guild(found[35])["bH+Fhl"], obj3);
                                return obj.open("CHANNEL_REORDER_FAILED", obj2);
                              }
                              clearTimeout(unmounted.failureToastTimer);
                              const _setTimeout = setTimeout;
                              unmounted.failureToastTimer = setTimeout(showToast, 1500);
                            }
                            tmp2Result = applyArgumentsResult(5745);
                          }
                          obj = applyArgumentsResult(1381);
                          let obj2 = { text: null, variant: "critical" };
                          let intl = applyArgumentsResult(1113).intl;
                          const obj4 = { name: null };
                          let obj3 = ToastActionCreatorsDefault;
                          obj4.name = applyArgumentsResult(5858).computeChannelName(closure_1_0, UserStore, RelationshipStore);
                          obj2.text = intl.formatToPlainString(_modDef4991["bH+Fhl"], obj4);
                          obj3.open("CHANNEL_REORDER_FAILED", obj2);
                          const tmp2Result2 = applyArgumentsResult(5858);
                        }
                      });
                      const batchChannelUpdateResult = GuildActionCreatorsDefault.batchChannelUpdate(guild.id, found);
                    } else {
                      throw new TypeError("Trying to call a non-function");
                    }
                  } else {
                    throw new TypeError("Trying to call a non-function");
                  }
                };
                obj3.onCancel = finish;
                AlertActionCreatorsDefault.show(obj3);
              }
            }
            obj2 = applyArgumentsResult(5118);
          }
        }
      }
    };
    return applyArgumentsResult;
  }
}
const prototype = GuildSettingsModalChannels.prototype;
prototype["componentWillUnmount"] = function componentWillUnmount() {
  this.unmounted = true;
  clearTimeout(this.failureToastTimer);
  clearTimeout(this.focusTimer);
  this.pendingFocusId = undefined;
};
prototype["componentDidMount"] = function componentDidMount() {
  this.updateNavigation();
};
prototype["componentDidUpdate"] = function componentDidUpdate(arg0) {
  this.updateNavigation(arg0);
  this.revealPendingRow();
};
prototype["updateNavigation"] = function updateNavigation(sortingType) {
  const self = this;
  _require = closure_18(this.context);
  const props = this.props;
  ({ sortingType, navigation, guild, channels } = props);
  let tmp = null != sortingType;
  ({ order, user } = props);
  if (tmp) {
    tmp = sortingType === sortingType.sortingType;
  }
  if (tmp) {
    let tmp2 = null != sortingType;
    if (!tmp2) {
      tmp2 = order === sortingType.order && guild === sortingType.guild && channels === sortingType.channels;
      const tmp3 = order === sortingType.order && guild === sortingType.guild && channels === sortingType.channels;
    }
    tmp = tmp2;
  }
  if (!tmp) {
    let fn;
    if (null != sortingType) {
      fn = () => null;
    }
    let obj = { headerLeft: fn, headerRight: null, headerTitle: null };
    if (null != sortingType) {
      let fn2 = () => {
        const obj = { textStyle: closure_0.headerRight, text: null, onPress: null };
        const intl = util.intl;
        obj.text = intl.string(util.t.i4jeWR);
        obj.onPress = self.props.onDone;
        return closure_2_16(HeaderActionButton.HeaderActionButton, obj);
      };
    } else {
      if (obj2.canManageACategory(user, guild, channels._categories)) {
        fn2 = () => {
          const obj = { textStyle: closure_0.headerRight, text: null, onPress: null };
          const intl = util.intl;
          obj.text = intl.string(util.t["0dOFq+"]);
          obj.onPress = self.handleSortStart;
          return closure_2_16(HeaderActionButton.HeaderActionButton, obj);
        };
      }
      obj2 = PermissionUtilsAll;
    }
    obj.headerRight = fn2;
    let stringResult;
    if (null != sortingType) {
      let intl = require("util").intl;
      stringResult = intl.string(require("util").t.OGiMXJ);
    }
    obj.headerTitle = stringResult;
    navigation.setOptions(obj);
  }
};
prototype["render"] = function render() {
  const self = this;
  const props = this.props;
  ({ channels, order, sortingType } = props);
  const hovering = this.state.hovering;
  let index;
  items = [];
  if (null != channels) {
    index = -1;
    const _categories = channels._categories;
    let item = _categories.forEach((channel) => {
      channel = channel.channel;
      let obj2;
      if ("null" !== channel.id) {
        channels(items[13]);
      }
      index = index + 1;
      obj2 = { data: [], category: channel, key: channel.id, index };
      const item = obj2[channel.id].forEach((channel) => {
        channel = channel.channel;
        if (tmp) {
          index = index + 1;
          const data = obj2.data;
          obj2 = { key: channel.id, channel, sortingType, isHovered: hovering === channel.id, index };
          data.push(obj2);
        }
        tmp = null == sortingType || sortingType.has(channel.type);
      });
      items.push(obj2);
    });
  }
  const obj = { style: closure_18(this.context).containerView, children: null };
  const obj3 = { ref: self.listRef, onContentSizeChange: self.revealPendingRow, onViewableItemsChanged: self.handleViewableItemsChanged, sections: items, sortingEnabled: null != sortingType, renderSectionHeader: self.renderSectionHeader, renderItem: self.renderItem, onRowMoved: self.handleDrop, order: null, onHoverChange: null, renderActiveDivider: null, contentContainerStyle: null, fontScale: null };
  const items1 = [closure_15];
  let tmp = closure_18(this.context);
  const tmp6 = items;
  HermesBuiltin.arraySpread(order, 1);
  obj3.order = items1;
  ({ handleHoverChange: obj2.onHoverChange, renderActiveDivider: obj2.renderActiveDivider } = self);
  obj3.contentContainerStyle = self.props.contentContainerStyle;
  obj3.fontScale = self.props.fontScale;
  const items2 = [closure_16(sortingType(items[38]), obj3), , ];
  let tmp5Result = null == sortingType;
  if (tmp5Result) {
    const obj5 = { guild: props.guild };
    tmp5Result = closure_16(CreateButton, obj5);
  }
  items2[1] = tmp5Result;
  items2[2] = closure_16(channels(tmp6[39]).NavScrim, {});
  obj.children = items2;
  return closure_17(closure_5, obj);
};
prototype["handleChannelPress"] = function handleChannelPress(id) {
  ChannelSettingsActionCreators.open(id);
};
GuildSettingsModalChannels.contextType = fn(5304).ThemeContext;
const size = fn(2);
let result = size.fileFinishedImporting("modules/guild_settings/native/GuildSettingsModalChannels.tsx");

export default function GuildSettingsModalChannelsConnected(onDone) {
  ({ guildId: require, contentContainerStyle } = onDone);
  const navigation = useNavigation.useNavigation();
  items = [GuildStore];
  const stateFromStores = initialize.useStateFromStores(items, () => GuildStore.getGuild(_require));
  const items1 = [GuildSettingsModalChannelsStore];
  const stateFromStores1 = initialize.useStateFromStores(items1, () => GuildSettingsModalChannelsStore.channels);
  const items2 = [UserStore];
  const stateFromStores2 = initialize.useStateFromStores(items2, () => {
    currentUser = currentUser.getCurrentUser();
    contentContainerStyle(bottom[53])(null != currentUser, "GuildSettingsModalChannelsConnected: currentUser cannot be undefined");
    return currentUser;
  });
  const items3 = [GuildSettingsModalChannelsStore];
  const stateFromStores3 = initialize.useStateFromStores(items3, () => GuildSettingsModalChannelsStore.channelList);
  const items4 = [GuildSettingsModalChannelsStore];
  const stateFromStores4 = initialize.useStateFromStores(items4, () => GuildSettingsModalChannelsStore.order);
  const items5 = [GuildSettingsModalChannelsStore];
  const stateFromStores5 = initialize.useStateFromStores(items5, () => GuildSettingsModalChannelsStore.sortingType);
  const tmp8 = contentContainerStyle(1634)();
  dependencyMap = tmp8;
  const items6 = [contentContainerStyle, tmp8.bottom, stateFromStores5];
  const memo = noop.useMemo(() => {
    if (null == stateFromStores5) {
      items = [contentContainerStyle, ];
      const obj = { paddingBottom: bottom.bottom + 32 + 44 };
      items[1] = obj;
      let tmp = items;
    } else {
      tmp = contentContainerStyle;
    }
    return tmp;
  }, items6);
  useFontScale;
  let tmp12 = null;
  if (null != stateFromStores4) {
    tmp12 = null;
    if (null != stateFromStores3) {
      tmp12 = null;
      if (null != stateFromStores1) {
        tmp12 = null;
        if (null != stateFromStores) {
          tmp12 = null;
          if (null != stateFromStores2) {
            const obj8 = { navigation, guild: stateFromStores, channels: stateFromStores1, user: stateFromStores2, channelList: stateFromStores3, order: stateFromStores4, sortingType: stateFromStores5, contentContainerStyle: memo, fontScale: tmp11, onDone: onDone.onDone };
            tmp12 = closure_16(GuildSettingsModalChannels, obj8);
          }
        }
      }
    }
  }
  return tmp12;
};
export { GuildSettingsModalChannels };