// discord_app/modules/directory_channels/native/components/GuildDirectory.tsx
import TTITrackerDefault from "../../../tti_analytics/TTITracker.tsx";
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import AnalyticsUtilsDefault from "../../../../utils/AnalyticsUtils.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import components_Button_Button from "../../../../design/components/Button/native/Button.native.tsx";
import FastImageDefault from "../../../../components_native/common/FastImage.tsx";
import Pressables from "../../../../design/void/Pressables/native/Pressables.tsx";
import MagnifyingGlassIcon from "../../../../design/components/Icon/native/redesign/generated/MagnifyingGlassIcon.tsx";
import TTIAnalyticsUtils from "../../../tti_analytics/native/TTIAnalyticsUtils.tsx";
import TTIFirstContentfulPaint from "../../../tti_analytics/native/TTIFirstContentfulPaint.tsx";
import GuildDirectorySearchModalActionCreatorsDefault from "GuildDirectorySearchModalActionCreators.tsx";
import GuildDirectoryAddModalActionCreatorsDefault from "GuildDirectoryAddModalActionCreators.tsx";
import GuildDirectoryActionCreatorsAll from "../../GuildDirectoryActionCreators.tsx";
import GuildDirectoryRowDefault from "GuildDirectoryRow.tsx";
import GuildDirectoryPlaceholderRowDefault from "GuildDirectoryPlaceholderRow.tsx";
import GuildDirectoryRowGenerator from "../GuildDirectoryRowGenerator.tsx";
import _mod14191 from "../../../../../_runtime/metro/14191__.js";
import HubProgressHeaderDefault from "../../../hub/native/components/progress_bar/HubProgressHeader.tsx";
import PlusMediumIcon from "../../../../design/components/Icon/native/redesign/generated/PlusMediumIcon.tsx";
import GuildDirectoryCategorySelectorDefault from "GuildDirectoryCategorySelector.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";
import GuildStore from "../../../../stores/GuildStore.tsx";
import ReadStateStore from "../../../../stores/ReadStateStore.tsx";
import GuildDirectoryStore from "../../GuildDirectoryStore.tsx";

require = fn;
function keyExtractor(type, arg1) {
  type = undefined;
  if (type != null) {
    type = type.type;
  }
  if (type === GuildDirectoryRowGenerator.RowType.ENTRY) {
    let guildId = type.entry.guildId;
  } else {
    let type1;
    if (type != null) {
      type1 = type.type;
    }
    const _HermesInternal = HermesInternal;
    guildId = "" + type1 + arg1.toString();
  }
  return guildId;
}
function renderItem(item) {
  item = item.item;
  let type;
  if (item != null) {
    type = item.type;
  }
  if (GuildDirectoryRowGenerator.RowType.HEADER === type) {
    const obj2 = { children: item.header };
    return collapsedCategories(GuildDirectoryHeaderRowItem, obj2);
  } else if (GuildDirectoryRowGenerator.RowType.ENTRY === type) {
    const obj = { entry: item.entry };
    return collapsedCategories(GuildDirectoryRowDefault, obj);
  } else {
    return collapsedCategories(GuildDirectoryPlaceholderRowDefault, {});
  }
}
function GuildDirectoryHeaderRowItem(children) {
  const tmp = closure_22();
  return collapsedCategories(Text_Text.Text, {
    style: closure_22().categorySectionText,
    variant: "body-md/semibold",
    color: "mobile-text-heading-primary",
    children: children.children,
  });
}
function GuildDirectoryHeader(guild) {
  guild = guild.guild;
  const tmp = closure_22();
  const features = guild.features;
  const obj = { style: tmp.headerWrapper, children: null };
  const hasItem = features.has(constants3.HUB);
  const obj2 = { source: _mod14191, style: tmp.backgroundImage };
  items = [collapsedCategories(FastImageDefault, obj2)];
  const obj3 = { style: tmp.textWrapper, children: null };
  const obj4 = { style: tmp.headerTitle, variant: "heading-xl/semibold", color: "text-overlay-light", children: null };
  const intl = util.intl;
  obj4.children = intl.string(util.t.IT7qoC);
  const items1 = [collapsedCategories(Text_Text.Text, obj4), , ,];
  const obj5 = { style: tmp.headerDescription, variant: "body-sm/medium", color: "text-overlay-light", children: null };
  const intl2 = util.intl;
  obj5.children = intl2.string(util.t["5PoYts"]);
  items1[1] = collapsedCategories(Text_Text.Text, obj5);
  const obj6 = {
    variant: "primary-overlay",
    icon: collapsedCategories(MagnifyingGlassIcon.MagnifyingGlassIcon, { size: "sm", color: "text-strong" }),
    text: null,
    onPress: null,
  };
  const intl3 = util.intl;
  obj6.text = intl3.string(util.t.nL2wKD);
  obj6.onPress = guild.onPressSearch;
  items1[2] = collapsedCategories(components_Button_Button.Button, obj6);
  items1[3] = collapsedCategories(TTIFirstContentfulPaint.TTIFirstContentfulPaint, { label: "hub_directory" });
  obj3.children = items1;
  items[1] = closure_1_19(hasOwnProperty, obj3);
  obj.children = items;
  const children = [closure_1_19(hasOwnProperty, obj)];
  let tmp5Result = null;
  if (hasItem) {
    const obj7 = { guild, onDirectoryPage: true };
    tmp5Result = collapsedCategories(HubProgressHeaderDefault, obj7);
  }
  children[1] = tmp5Result;
  return closure_1_19(nativeID, { children });
}
function GuildDirectoryFooter(hideFooter) {
  ({ guild: require, channel } = hideFooter);
  const tmp = closure_22();
  let tmp4 = null;
  if (obj.useCanCreateOrAddGuildInDirectory(channel)) {
    tmp4 = null;
    if (!hideFooter.hideFooter) {
      const obj2 = { accessibilityRole: "button", accessibilityLabel: null, onPress: null, children: null };
      const intl = util.intl;
      obj2.accessibilityLabel = intl.string(util.t.H9jxS1);
      obj2.onPress = function onPress() {
        return GuildDirectoryAddModalActionCreatorsDefault.open({
          directoryGuildName: user.name,
          directoryGuildId: user.id,
          directoryChannelId: channel.id,
        });
      };
      const obj3 = { style: tmp.footer, children: null };
      const obj4 = { style: tmp.addIcon, children: closure_18(PlusMediumIcon.PlusMediumIcon, {}) };
      items = [closure_18(closure_5, obj4)];
      const obj5 = { variant: "body-md/semibold", color: "mobile-text-heading-primary", children: null };
      const intl2 = util.intl;
      obj5.children = intl2.string(util.t.H9jxS1);
      items[1] = closure_18(Text_Text.Text, obj5);
      obj3.children = items;
      obj2.children = closure_19(closure_5, obj3);
      tmp4 = closure_18(Pressables.PressableOpacity, obj2);
    }
  }
  return tmp4;
}
get_ActivityIndicator = fn(17);
({ View: hasOwnProperty, SectionList: closure_6, StyleSheet } = get_ActivityIndicator);
const DirectoryEntryCategories = fn(13827).DirectoryEntryCategories;
const GuildDirectoryConstants = fn(13832);
const GUILD_DIRECTORY_BASE_HEADER_HEIGHT = GuildDirectoryConstants.GUILD_DIRECTORY_BASE_HEADER_HEIGHT;
({ GUILD_DIRECTORY_PROGRESS_BAR_HEIGHT: closure_12, DirectoryChannelScrollBehavior: map1 } = GuildDirectoryConstants);
const Constants = fn(1071);
({
  AnalyticsObjectTypes: closure_14,
  AnalyticsObjects: closure_15,
  AnalyticEvents: closure_16,
  GuildFeatures: closure_17,
} = Constants);
const jsxProd = fn(21);
({ jsx: closure_18, jsxs: closure_19, Fragment: closure_20 } = jsxProd);
let closure_21 = Array(20).fill(null);
const createStyles = fn(5398);
let obj = {
  border: null,
  container: null,
  list: null,
  headerWrapper: null,
  backgroundImage: null,
  textWrapper: null,
  headerTitle: null,
  headerDescription: null,
  footer: null,
  addIcon: null,
  categorySectionText: null,
};
const ArrayResult = Array(20);
obj.border = { height: StyleSheet.hairlineWidth, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST };
obj.container = { flex: 1 };
let obj3 = { height: StyleSheet.hairlineWidth, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST };
obj.list = { backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW };
obj.headerWrapper = { overflow: "hidden", height: GUILD_DIRECTORY_BASE_HEADER_HEIGHT };
obj.backgroundImage = { resizeMode: "cover", width: "100%" };
obj.textWrapper = { position: "absolute", bottom: 0, left: 0, right: 0, padding: 16, alignContent: "center" };
obj.headerTitle = { textAlign: "center", marginBottom: 8 };
obj.headerDescription = { lineHeight: 18, textAlign: "center", paddingHorizontal: 20, marginBottom: 72 };
obj.footer = { flexDirection: "row", padding: 16, alignItems: "center" };
let size = {
  marginRight: 16,
  height: 40,
  width: 40,
  alignItems: "center",
  justifyContent: "center",
  borderRadius: 20,
  backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST,
};
obj.addIcon = size;
obj.categorySectionText = { padding: 16, paddingBottom: 4 };
let closure_22 = createStyles.createStyles(obj);
size = fn(2);
const result = size.fileFinishedImporting("modules/directory_channels/native/components/GuildDirectory.tsx");

export default function GuildDirectory(channel) {
  channel = channel.channel;
  const guildId = channel.guildId;
  dependencyMap = undefined;
  let sum1;
  let currentCategoryId;
  let directoryEntries;
  let directoryIsFetching;
  let allEntriesCount;
  let categoryCounts;
  let ref;
  let ref2;
  let _location;
  let history;
  function handleTapCategory() {
    if (ref2.current >= sum1) {
      closure_3.current = true;
    }
  }
  let tmp = closure_22();
  let BACKGROUND_BASE_LOW = dependencyMap;
  items = [directoryIsFetching];
  let handleTapSearch = channel(504).useStateFromStores(items, () => GuildStore.getGuild(guildId));
  dependencyMap = sum1.useRef(null);
  let obj = channel(504);
  const chatDockHeight = channel(12141).useChatDockHeight();
  let obj3 = channel(12141);
  const connectedConjureAppsChatInset = channel(12151).useConnectedConjureAppsChatInset();
  let sum = Math.max(guildId(1637)().bottom, chatDockHeight) + connectedConjureAppsChatInset;
  const obj4 = channel(12151);
  const hubProgressBarCompletedSteps = channel(14189).useHubProgressBarCompletedSteps(handleTapSearch);
  const obj5 = channel(14189);
  if (null == obj6.getNextHubProgressStep(hubProgressBarCompletedSteps)) {
    sum1 = ref2;
  } else {
    sum1 = _location + ref2;
  }
  obj6 = channel(14189);
  const items1 = [categoryCounts];
  const stateFromStoresObject = channel(504).useStateFromStoresObject(items1, () => {
    currentCategoryId = GuildDirectoryStore.getCurrentCategoryId(channel.id);
    let tmp3 = null;
    if (currentCategoryId !== DirectoryEntryCategories.ALL) {
      tmp3 = currentCategoryId;
    }
    directoryEntries = GuildDirectoryStore.getDirectoryEntries(channel.id, tmp3);
    const directoryAllEntriesCount = GuildDirectoryStore.getDirectoryAllEntriesCount(channel.id);
    const obj2 = {
      currentCategoryId,
      directoryEntries,
      directoryIsFetching: null,
      allEntriesCount: null,
      categoryCounts: null,
    };
    const directoryCategoryCounts = GuildDirectoryStore.getDirectoryCategoryCounts(channel.id);
    let isFetchingResult = GuildDirectoryStore.isFetching();
    if (!isFetchingResult) {
      isFetchingResult = null === currentCategoryId && null == directoryEntries;
      const tmp8 = null === currentCategoryId && null == directoryEntries;
    }
    obj2.directoryIsFetching = isFetchingResult;
    obj2.allEntriesCount = directoryAllEntriesCount;
    obj2.categoryCounts = directoryCategoryCounts;
    return obj2;
  });
  currentCategoryId = stateFromStoresObject.currentCategoryId;
  directoryEntries = stateFromStoresObject.directoryEntries;
  directoryIsFetching = stateFromStoresObject.directoryIsFetching;
  allEntriesCount = stateFromStoresObject.allEntriesCount;
  categoryCounts = stateFromStoresObject.categoryCounts;
  const items2 = [directoryEntries, directoryIsFetching];
  const effect = obj2.useEffect(() => {
    TTIAnalyticsUtils.trackAppUIViewed();
    let obj3 = directoryEntries;
    if (directoryEntries == null) {
      obj3 = {};
    }
    TTITrackerDefault.recordRender(Object.keys(obj3).length, !directoryIsFetching);
  }, items2);
  const items3 = [channel.id];
  const effect1 = obj2.useEffect(
    () => () => {
      const lastMessageIdResult = allEntriesCount.lastMessageId(id.id);
      if (null != lastMessageIdResult) {
        const obj = channel(closure_3[33]);
        const obj2 = {
          object: constants.ACK_GUILD_DIRECTORY_CHANNEL_VIEWED,
          objectType: handleTapCategory.ACK_AUTOMATIC,
        };
        obj.ack(id.id, obj2, true, true, lastMessageIdResult);
      }
    },
    items3,
  );
  const items4 = [directoryIsFetching, directoryEntries, currentCategoryId];
  let memo = obj2.useMemo(() => {
    if (directoryIsFetching) {
      let directoryRows = closure_21;
    } else if (null != directoryEntries) {
      const _Object = Object;
      directoryRows = GuildDirectoryRowGenerator.generateDirectoryRows(tmp, Object.values(tmp2), currentCategoryId);
    } else {
      directoryRows = [];
    }
    return directoryRows;
  }, items4);
  ref = obj2.useRef(null);
  ref2 = obj2.useRef(0);
  const tmp2Result = channel(504);
  _location = channel(5563).useLocation();
  const tmp2Result3 = channel(5563);
  history = channel(5563).useHistory();
  const items5 = [_location, history];
  const effect2 = obj2.useEffect(() => {
    state = _location.state;
    let scrollBehavior;
    if (state != null) {
      scrollBehavior = state.scrollBehavior;
    }
    if (scrollBehavior === constants.GUILD_LIST_TOP) {
      const current = ref.current;
      if (current != null) {
        current.scrollToLocation({ sectionIndex: 0, itemIndex: 0, animated: true, viewOffset: 0 });
      }
      const obj = { state: {} };
      const replaced = history.replace(obj);
    }
  }, items5);
  const items6 = [channel.id];
  const effect3 = obj2.useEffect(() => {
    directoryEntries = GuildDirectoryActionCreatorsAll.fetchDirectoryEntries(channel.id);
    const directoryCounts = GuildDirectoryActionCreatorsAll.fetchDirectoryCounts(channel.id);
  }, items6);
  let id;
  if (handleTapSearch != null) {
    id = handleTapSearch.id;
  }
  const items7 = [id, channel.id, currentCategoryId];
  const effect4 = obj2.useEffect(() => {
    const obj2 = { directory_channel_id: channel.id, directory_guild_id: null, primary_category_id: null };
    let id;
    if (handleTapSearch != null) {
      id = handleTapSearch.id;
    }
    obj2.directory_guild_id = id;
    obj2.primary_category_id = currentCategoryId;
    AnalyticsUtilsDefault.track(constants2.GUILD_DIRECTORY_CHANNEL_VIEWED, obj2);
  }, items7);
  const items8 = [memo];
  const effect5 = obj2.useEffect(() => {
    if (ref.current) {
      const current = ref.current;
      if (current != null) {
        current.scrollToLocation({ sectionIndex: 0, itemIndex: 0, animated: true, viewOffset: 0 });
      }
      tmp.current = null;
    }
  }, items8);
  if (null == handleTapSearch) {
    return null;
  } else {
    if (!directoryIsFetching) {
      if (0 === allEntriesCount) {
        let obj7 = { style: tmp.container, children: null };
        const obj8 = { style: null, children: null };
        const obj9 = { paddingBottom: sum };
        obj8.style = obj9;
        const obj10 = { style: tmp.border };
        const items9 = [closure_18(tmp22, obj10), ,];
        const obj11 = { guild: handleTapSearch, channel };
        items9[1] = closure_18(tmp3(14321), obj11);
        items9[2] = closure_18(tmp2(12780).TTIFirstContentfulPaint, { label: "guild_directory_empty" });
        obj8.children = items9;
        const items10 = [closure_19(tmp22, obj8), closure_18(tmp3(14325), {})];
        obj7.children = items10;
      }
      closure_19(tmp22, obj7);
    }
    const obj12 = { style: tmp.container, children: null };
    const obj13 = {
      ref,
      onScroll: function handleScroll(nativeEvent) {
        closure_11.current = nativeEvent.nativeEvent.contentOffset.y;
      },
      scrollEventThrottle: 16,
      contentContainerStyle: null,
      windowSize: 10,
      ListHeaderComponent: null,
      sections: null,
      stickySectionHeadersEnabled: true,
      style: null,
      scrollIndicatorInsets: null,
      keyExtractor: null,
      renderItem: null,
      renderSectionHeader: null,
      ListFooterComponent: null,
    };
    const obj14 = { paddingBottom: sum };
    obj13.contentContainerStyle = obj14;
    sum = GuildDirectoryHeader;
    const obj15 = { guild: handleTapSearch, onPressSearch: null };
    handleTapSearch = function handleTapSearch() {
      GuildDirectorySearchModalActionCreatorsDefault.open({ channel });
    };
    obj15.onPressSearch = handleTapSearch;
    obj13.ListHeaderComponent = closure_18(GuildDirectoryHeader, obj15);
    ref = { data: memo };
    memo = [ref];
    obj13.sections = memo;
    obj13.style = tmp.list;
    obj13.scrollIndicatorInsets = { right: 1 };
    tmp = keyExtractor;
    obj13.keyExtractor = keyExtractor;
    obj13.renderItem = renderItem;
    obj13.renderSectionHeader = function renderSectionHeader() {
      return collapsedCategories(GuildDirectoryCategorySelectorDefault, {
        onCategorySelected: handleTapCategory,
        channel,
        categoryCounts,
        allEntriesCount,
      });
    };
    obj13.ListFooterComponent = function ListFooterComponent() {
      return collapsedCategories(GuildDirectoryFooter, { guild: handleTapSearch, channel, hideFooter: false });
    };
    const items11 = [closure_18(directoryEntries, obj13)];
    const obj16 = { background: null };
    BACKGROUND_BASE_LOW = tmp3(575).colors.BACKGROUND_BASE_LOW;
    obj16.background = BACKGROUND_BASE_LOW;
    items11[1] = closure_18(tmp3(14325), obj16);
    obj12.children = items11;
    obj7 = obj12;
    const tmp3Result = tmp3(14325);
  }
  const tmp2Result4 = channel(5563);
}
