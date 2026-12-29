// discord_app/modules/channel_list_v2/native/RedesignChannelList.tsx
import ChannelListState from "../../guild_sidebar/ChannelListState.tsx";
import TTIFirstContentfulPaint from "../../tti_analytics/native/TTIFirstContentfulPaint.tsx";
import roundToNearestPixelDefault from "../../voice_panel/native/utils/roundToNearestPixel.tsx";
import GuildsRenderExperiment2 from "../../main_tabs_v2/native/tabs/guilds/GuildsRenderExperiment.tsx";
import useHomeDrawerGesture from "../../home_drawer/native/useHomeDrawerGesture.tsx";
import RedesignGuildHeaderDefault from "RedesignGuildHeader.tsx";
import registerSidebarVisibilityMethods from "../../guilds_bar/native/utils/registerSidebarVisibilityMethods.tsx";
import ChannelsUnreadBarsDefault from "unread_bars/ChannelsUnreadBars.tsx";
import renderRedesignChannelListItem from "renderRedesignChannelListItem.tsx";
import useShouldRenderChannelList from "../../guild_sidebar/native/useShouldRenderChannelList.tsx";
import GuildUpsellChannelListDefault from "../../game_community_upsell/native/GuildUpsellChannelList.tsx";
import WaterwheelsDiscoverPanelDefault from "../../waterwheels/discover/native/WaterwheelsDiscoverPanel.tsx";
import GuildsEmptyDefault from "../../main_tabs_v2/native/tabs/guilds/empty_states/GuildsEmpty.tsx";
import NsfwGateGuildSidebarDefault from "../../age_gate/native/components/NsfwGateGuildSidebar.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";
import AccessibilityStore from "../../a11y/AccessibilityStore.tsx";
import ChannelListStore from "../../guild_sidebar/ChannelListStore.tsx";
import HomeDrawerStore from "../../home_drawer/native/HomeDrawerStore.tsx";
import GuildStore from "../../../stores/GuildStore.tsx";
import SelectedChannelStore from "../../../stores/SelectedChannelStore.tsx";
import SortedVoiceStateStore from "../../../stores/views/SortedVoiceStateStore.tsx";

require = fn;
function GuildChannels(arg0) {
  const shouldRenderChannelList = useShouldRenderChannelList.useShouldRenderChannelList();
  const GuildsRenderExperiment = GuildsRenderExperiment2.GuildsRenderExperiment;
  if (!GuildsRenderExperiment.useConfig({ location: "GuildChannels" }).enabled) {
    const obj2 = { shouldRender: shouldRenderChannelList };
    const merged = Object.assign(arg0);
    let tmp2 = closure_1_16(GuildChannelsList, obj2);
  } else {
    tmp2 = null;
  }
  return tmp2;
}
function GuildChannelsList(shouldRender) {
  const merged = Object.assign(shouldRender, Object.assign({ shouldRender: 0 }));
  let found1;
  dependencyMap = undefined;
  const found = found1(19046)(merged.guild).filter(merged(18953).isMobileGuildActionRow);
  const hasItem = found.includes(ChannelListGuildActionRow.GUILD_CONJURE);
  merged(9927);
  found1 = found;
  if (hasItem) {
    found1 = found;
    if (!tmp7) {
      found1 = found.filter((item) => item !== constants.GUILD_CONJURE);
    }
  }
  const arr = found1(19046)(merged.guild);
  const tmp4 = merged;
  ({
    rows: c2,
    gameClaimMarkAsDismissed,
    applicationAccountLinkMarkAsDismissed,
    startApplicationAccountLinkAuthorization,
    accountLinkApplication,
  } = found1(19049)(merged.guild));
  const tmp9 = found1(19049)(merged.guild);
  items = [ChannelListStore];
  const stateFromStoresObject = tmp4(504).useStateFromStoresObject(items, () =>
    ChannelListStore.getGuild(merged.guild.id, { guildActionRows: found1, channelNoticeRows }),
  );
  let tmp13 = null;
  if (shouldRender.shouldRender) {
    const obj = {};
    const merged1 = Object.assign(merged);
    obj.guildChannels = tmp11;
    obj.guildChannelsVersion = tmp12;
    obj.gameClaimMarkAsDismissed = gameClaimMarkAsDismissed;
    obj.applicationAccountLinkMarkAsDismissed = applicationAccountLinkMarkAsDismissed;
    obj.startApplicationAccountLinkAuthorization = startApplicationAccountLinkAuthorization;
    obj.accountLinkApplication = accountLinkApplication;
    tmp13 = closure_16(closure_19, obj);
  }
  return tmp13;
}
function ChannelsWrapper(selectedGuildId) {
  selectedGuildId = selectedGuildId.selectedGuildId;
  const selectedChannelId = selectedGuildId.selectedChannelId;
  const merged = Object.assign(selectedGuildId, Object.assign({ selectedGuildId: 0, selectedChannelId: 0 }));
  items = [GuildStore];
  const stateFromStores = selectedGuildId(504).useStateFromStores(items, () => GuildStore.getGuild(selectedGuildId));
  const obj = selectedGuildId(504);
  const items1 = [SelectedChannelStore];
  const stateFromStores1 = selectedGuildId(504).useStateFromStores(items1, () => voiceChannelId.getVoiceChannelId());
  if (selectedGuildId === closure_13) {
    const obj3 = { style: merged.style };
    return closure_16(GuildUpsellChannelListDefault, obj3);
  } else if (selectedGuildId === closure_14) {
    const obj4 = { style: merged.style };
    return closure_16(WaterwheelsDiscoverPanelDefault, obj4);
  } else {
    if (null != stateFromStores) {
      if (selectedGuildId !== closure_12) {
        if (tmp2Result.isFavoritesGuildId(selectedGuildId)) {
          const obj5 = {};
          const merged1 = Object.assign(merged);
          obj5.guild = stateFromStores;
          obj5.selectedChannelId = selectedChannelId;
          obj5.selectedVoiceChannelId = stateFromStores1;
          return closure_16(tmp2(19105).default, obj5);
        } else {
          if (tmp2Result2.shouldNSFWGateGuild(selectedGuildId)) {
            const obj6 = { style: merged.style, guildId: selectedGuildId };
            let tmp6Result = closure_16(NsfwGateGuildSidebarDefault, obj6);
          } else {
            const obj7 = {};
            const merged2 = Object.assign(merged);
            obj7.guild = stateFromStores;
            obj7.selectedChannelId = selectedChannelId;
            obj7.selectedVoiceChannelId = stateFromStores1;
            tmp6Result = closure_16(GuildChannels, obj7);
          }
          return tmp6Result;
        }
        tmp2Result = tmp2(5602);
      }
    }
    const obj8 = { style: merged.style, selectedGuildId };
    return closure_16(GuildsEmptyDefault, obj8);
  }
  const obj2 = selectedGuildId(504);
}
const View = fn(17).View;
const Constants = fn(1071);
({ EMPTY_NUX_SERVER: closure_12, MOBILE_GUILD_UPSELL_LIST: map1, WATERWHEELS: closure_14 } = Constants);
const ChannelListGuildActionRow = fn(10000).ChannelListGuildActionRow;
const jsxProd = fn(21);
({ jsx: closure_16, jsxs: closure_17, Fragment: closure_18 } = jsxProd);
const memoResult = noop.memo(function ChannelList(gameClaimMarkAsDismissed) {
  gameClaimMarkAsDismissed = gameClaimMarkAsDismissed.gameClaimMarkAsDismissed;
  let guild = gameClaimMarkAsDismissed.guild;
  const guildChannels = gameClaimMarkAsDismissed.guildChannels;
  const selectedChannelId = gameClaimMarkAsDismissed.selectedChannelId;
  const selectedVoiceChannelId = gameClaimMarkAsDismissed.selectedVoiceChannelId;
  const applicationAccountLinkMarkAsDismissed = gameClaimMarkAsDismissed.applicationAccountLinkMarkAsDismissed;
  const startApplicationAccountLinkAuthorization = gameClaimMarkAsDismissed.startApplicationAccountLinkAuthorization;
  const accountLinkApplication = gameClaimMarkAsDismissed.accountLinkApplication;
  const favoritesSuggestionsNoticeHeight = gameClaimMarkAsDismissed.favoritesSuggestionsNoticeHeight;
  ({ contentInset, style } = gameClaimMarkAsDismissed);
  const categoryStyles = gameClaimMarkAsDismissed(guildChannels[16]).useCategoryStyles();
  const tmp5 = guild(guildChannels[17])(guild);
  const bannerHeight = tmp5.bannerHeight;
  const bannerWidth = tmp5.bannerWidth;
  const headerHeight = tmp5.headerHeight;
  const fontScale = tmp5.fontScale;
  const listViewportHeight = tmp5.listViewportHeight;
  ({ listTop, listBottom, listPaddingBottom } = tmp5);
  const ref = selectedVoiceChannelId.useRef(null);
  let obj = gameClaimMarkAsDismissed(guildChannels[16]);
  const config = guild(guildChannels[18]).useConfig({ location: "Channel List" });
  const list = config.list;
  items = [ref, guildChannels, list];
  const effect = selectedVoiceChannelId.useEffect(() => {
    const result = registerSidebarVisibilityMethods.registerFastListChannelVisibilityMethod(ref, guildChannels);
  }, items);
  const sections = guildChannels.getSections(false);
  const id = guild.id;
  let obj2 = guild(guildChannels[18]);
  let obj3 = gameClaimMarkAsDismissed(guildChannels[20]);
  const externalScrollEventHandler = gameClaimMarkAsDismissed(guildChannels[20]).useExternalScrollEventHandler({ id });
  const isHomeDrawerEnabled = gameClaimMarkAsDismissed(guildChannels[21]).useIsHomeDrawerEnabled();
  const items1 = [guildChannels, guild, headerHeight];
  const callback = selectedVoiceChannelId.useCallback(() => {
    state = favoritesSuggestionsNoticeHeight.getState();
    state.noteInteraction();
  }, []);
  const items2 = [guild, bannerHeight, bannerWidth];
  const callback1 = selectedVoiceChannelId.useCallback(
    (fastList) => closure_2_16(ChannelsUnreadBarsDefault, { fastList, guildChannels, guild, headerHeight }),
    items1,
  );
  const callback2 = selectedVoiceChannelId.useCallback(
    (scrollPosValue) =>
      closure_2_16(
        RedesignGuildHeaderDefault,
        { guild, scrollPosition: scrollPosValue.scrollPosValue, bannerHeight, bannerWidth },
        guild.id,
      ),
    items2,
  );
  const callback3 = selectedVoiceChannelId.useCallback(() => {
    const result = gameClaimMarkAsDismissed(guildChannels[24]).logChannelListEndReached();
  }, []);
  const obj4 = gameClaimMarkAsDismissed(guildChannels[21]);
  const recentlyActiveChannelsEnabled = gameClaimMarkAsDismissed(guildChannels[25]).useRecentlyActiveChannelsEnabled();
  const obj5 = gameClaimMarkAsDismissed(guildChannels[25]);
  const items3 = [bannerWidth];
  const items4 = [guild.id];
  const stateFromStores = gameClaimMarkAsDismissed(guildChannels[26]).useStateFromStores(
    items3,
    () => SortedVoiceStateStore.getVoiceStates(guild.id),
    items4,
  );
  const obj6 = gameClaimMarkAsDismissed(guildChannels[26]);
  const optInEnabledForGuild = gameClaimMarkAsDismissed(guildChannels[27]).useOptInEnabledForGuild(guild.id);
  const obj7 = gameClaimMarkAsDismissed(guildChannels[27]);
  const guildLiveChannelNoticeInfo = gameClaimMarkAsDismissed(guildChannels[28]).useGuildLiveChannelNoticeInfo(
    guild.id,
  );
  const obj8 = gameClaimMarkAsDismissed(guildChannels[28]);
  const scaledLiveChannelNoticeHeight = gameClaimMarkAsDismissed(guildChannels[29]).getScaledLiveChannelNoticeHeight(
    fontScale,
    guildLiveChannelNoticeInfo,
  );
  closure_129_0 = ref;
  const obj9 = gameClaimMarkAsDismissed(guildChannels[29]);
  const navigation = gameClaimMarkAsDismissed(guildChannels[12]).useNavigation();
  closure_129_1 = navigation;
  const items5 = [navigation, ref];
  const effect1 = selectedVoiceChannelId.useEffect(() => {
    c0 = -1;
    guild = guild.addListener("tabPress", (arg0) => {
      let timeout = arg0;
      if (null != obj.coerceGuildsRoute(guild(guildChannels[14])())) {
        if (-1 === timeout) {
          const _clearTimeout2 = clearTimeout;
          clearTimeout(timeout);
          const _setTimeout = setTimeout;
          timeout = setTimeout(() => {
            clearTimeout(c0);
            c0 = -1;
            const defaultPrevented = focused.isFocused();
            const animationFrame = requestAnimationFrame(() => {
              let tmp = closure_0;
              if (closure_0) {
                tmp = !defaultPrevented.defaultPrevented;
              }
              if (tmp) {
                tmp = null != gameClaimMarkAsDismissed.current;
              }
              if (tmp) {
                const current = gameClaimMarkAsDismissed.current;
                current.scrollToTop(!AccessibilityStore.useReducedMotion);
              }
            });
          }, 300);
        } else {
          const _clearTimeout = clearTimeout;
          clearTimeout(timeout);
          timeout = -1;
        }
      }
    });
    return () => {
      closure_1();
    };
  }, items5);
  const items6 = [guildChannels, sections];
  const callback4 = selectedVoiceChannelId.useCallback((arg0) => {
    const diff = arg0 - 1;
    let tmp2 = diff;
    if (arg0 <= ChannelListState.SECTION_INDEX_FIRST_NAMED_CATEGORY) {
      tmp2 = diff;
      if (0 <= diff) {
        let tmp4 = diff;
        tmp2 = diff;
        if (sections[diff] <= 0) {
          const diff1 = tmp4 - 1;
          tmp2 = diff1;
          while (0 <= diff1) {
            tmp4 = diff1;
            tmp2 = diff1;
            if (sections[diff1] > 0) {
              break;
            }
          }
        }
      }
    }
    let tmp7 = -1 !== tmp2;
    if (-1 !== tmp2) {
      tmp7 = !renderRedesignChannelListItem.getChannelListSectionHasFooterDivider(guildChannels, tmp2);
    }
    return tmp7;
  }, items6);
  const items7 = [
    guildChannels,
    fontScale,
    stateFromStores,
    scaledLiveChannelNoticeHeight,
    favoritesSuggestionsNoticeHeight,
    listViewportHeight,
  ];
  const items8 = [
    guildChannels,
    selectedChannelId,
    guild,
    gameClaimMarkAsDismissed,
    applicationAccountLinkMarkAsDismissed,
    startApplicationAccountLinkAuthorization,
    accountLinkApplication,
  ];
  const callback5 = selectedVoiceChannelId.useCallback((section, row) => {
    const channelListItemSize = renderRedesignChannelListItem.getChannelListItemSize({
      guildChannels,
      section,
      row,
      fontScale,
      voiceStates: stateFromStores,
      liveChannelNoticeHeight: scaledLiveChannelNoticeHeight,
      favoritesSuggestionsNoticeHeight,
      listViewportHeight,
    });
    return roundToNearestPixelDefault(channelListItemSize);
  }, items7);
  const items9 = [guildChannels, fontScale, callback4];
  const callback6 = selectedVoiceChannelId.useCallback((section, row) => {
    const obj = {
      children: renderRedesignChannelListItem.renderChannelListItem({
        guildChannels,
        section,
        row,
        selectedChannelId,
        guild,
        gameClaimMarkAsDismissed,
        applicationAccountLinkMarkAsDismissed,
        startApplicationAccountLinkAuthorization,
        accountLinkApplication,
      }),
    };
    return closure_2_16(View, obj);
  }, items8);
  const items10 = [guildChannels, recentlyActiveChannelsEnabled, callback4, categoryStyles];
  const callback7 = selectedVoiceChannelId.useCallback((section) => {
    const channelListSectionHeaderSize = renderRedesignChannelListItem.getChannelListSectionHeaderSize(
      guildChannels,
      section,
      fontScale,
      callback4(section),
    );
    return roundToNearestPixelDefault(channelListSectionHeaderSize);
  }, items9);
  const items11 = [guildChannels, optInEnabledForGuild, stateFromStores, selectedChannelId, selectedVoiceChannelId];
  const callback8 = selectedVoiceChannelId.useCallback(
    (section) =>
      closure_2_16(View, {
        children: renderRedesignChannelListItem.renderChannelListSectionHeader(
          guildChannels,
          section,
          recentlyActiveChannelsEnabled,
          callback4(section),
          categoryStyles,
        ),
      }),
    items10,
  );
  const items12 = [guildChannels, optInEnabledForGuild, stateFromStores, selectedChannelId, selectedVoiceChannelId];
  const callback9 = selectedVoiceChannelId.useCallback((section) => {
    const result = renderRedesignChannelListItem.calculateVoiceSummary({
      guildChannels,
      section,
      optInChannelsEnabled: optInEnabledForGuild,
      voiceStates: stateFromStores,
      selectedChannelId,
      selectedVoiceChannelId,
    });
    const obj2 = {
      guildChannels,
      section,
      optInChannelsEnabled: optInEnabledForGuild,
      voiceStates: stateFromStores,
      selectedChannelId,
      selectedVoiceChannelId,
    };
    const channelListSectionFooterSize = renderRedesignChannelListItem.getChannelListSectionFooterSize(
      guildChannels,
      section,
      result,
    );
    return roundToNearestPixelDefault(channelListSectionFooterSize);
  }, items11);
  const items13 = [sections];
  const callback10 = selectedVoiceChannelId.useCallback((section) => {
    const result = renderRedesignChannelListItem.calculateVoiceSummary({
      guildChannels,
      section,
      optInChannelsEnabled: optInEnabledForGuild,
      voiceStates: stateFromStores,
      selectedChannelId,
      selectedVoiceChannelId,
    });
    const obj2 = {
      guildChannels,
      section,
      optInChannelsEnabled: optInEnabledForGuild,
      voiceStates: stateFromStores,
      selectedChannelId,
      selectedVoiceChannelId,
    };
    return closure_2_16(View, {
      children: renderRedesignChannelListItem.renderChannelListSectionFooter(guildChannels, section, ref, result),
    });
  }, items12);
  const items14 = [guildChannels];
  const memo = selectedVoiceChannelId.useMemo(() => 0 === sections.reduce((acc, item) => acc + item, 0), items13);
  const callback11 = selectedVoiceChannelId.useCallback(
    (arg0, arg1, arg2) => renderRedesignChannelListItem.getFastListRecyclerKey(guildChannels, arg0, arg1, arg2),
    items14,
  );
  const context = selectedVoiceChannelId.useContext(guild(guildChannels[33]));
  const obj10 = gameClaimMarkAsDismissed(guildChannels[12]);
  const youBarTotalHeight = gameClaimMarkAsDismissed(guildChannels[34]).useYouBarTotalHeight(16);
  const obj11 = gameClaimMarkAsDismissed(guildChannels[34]);
  const obj13 = {
    endReachedThreshold: listBottom + listPaddingBottom,
    getItemSize: callback5,
    getRecyclerKey: callback11,
    getSectionFooterSize: callback9,
    getSectionHeaderSize: callback7,
    headerSize: listTop,
    initialScrollItem: null,
    initialScrollSection: null,
    insetEnd: null,
    listViewportHeight: null,
    onEndReached: null,
    onScroll: null,
    onScrollWorklet: null,
    renderAccessory: null,
    renderHeader: null,
    renderItem: null,
    renderSectionFooter: null,
    renderSectionHeader: null,
    scrollIndicatorInsetBottom: null,
    sections: null,
    waitFor: null,
  };
  const youBarTotalHeight1 = gameClaimMarkAsDismissed(guildChannels[34]).useYouBarTotalHeight(-16);
  const obj12 = gameClaimMarkAsDismissed(guildChannels[34]);
  let row;
  if (!obj14.isGameCommunityServerPreview(id)) {
    const first = selectedChannelId(guildChannels.getSectionRowsFromChannel(selectedChannelId), 1)[0];
    if (null != first) {
      if (null != first.row) {
        if (first.row >= 0) {
          if (first.section >= 0) {
            row = first.row;
          }
        }
      }
    }
  }
  obj13.initialScrollItem = row;
  obj14 = gameClaimMarkAsDismissed(guildChannels[15]);
  let section;
  if (!tmpResult.isGameCommunityServerPreview(id)) {
    const first1 = selectedChannelId(guildChannels.getSectionRowsFromChannel(selectedChannelId), 1)[0];
    if (null != first1) {
      if (null != first1.row) {
        if (first1.row >= 0) {
          if (first1.section >= 0) {
            section = first1.section;
          }
        }
      }
    }
  }
  obj13.initialScrollSection = section;
  obj13.insetEnd = youBarTotalHeight;
  obj13.listViewportHeight = listViewportHeight;
  obj13.onEndReached = callback3;
  let tmp41;
  if (isHomeDrawerEnabled) {
    tmp41 = callback;
  }
  obj13.onScroll = tmp41;
  obj13.onScrollWorklet = externalScrollEventHandler;
  obj13.renderAccessory = callback1;
  obj13.renderHeader = callback2;
  obj13.renderItem = callback6;
  obj13.renderSectionFooter = callback10;
  obj13.renderSectionHeader = callback8;
  obj13.scrollIndicatorInsetBottom = youBarTotalHeight1;
  obj13.sections = sections;
  obj13.waitFor = context;
  const obj15 = { profile: null, children: null };
  tmpResult = gameClaimMarkAsDismissed(guildChannels[15]);
  obj15.profile = gameClaimMarkAsDismissed(guildChannels[35]).Profiles.Channels;
  const obj16 = { style, contentInset, children: null };
  const tmp44 = recentlyActiveChannelsEnabled;
  const tmp4Result = guild(guildChannels[35]);
  const items15 = [sections(guild(guildChannels[38]), { guild })];
  if (memo) {
    const obj17 = { guild };
    let tmp42Result = tmp42(tmp4(tmp2[39]), obj17);
  } else {
    const obj18 = { ref, drawDistanceMode: config.drawDistance };
    const merged = Object.assign(obj13);
    tmp42Result = tmp42(tmp4("legend" === list ? tmp2[40] : tmp2[41]), obj18, guild.id);
    const tmp4Result4 = tmp4("legend" === list ? tmp2[40] : tmp2[41]);
  }
  const tmp4Result3 = guild(guildChannels[37]);
  items15[1] = tmp42Result;
  obj16.children = items15;
  obj15.children = sections(gameClaimMarkAsDismissed(guildChannels[36]).LayerScope, {
    children: tmp44(guild(guildChannels[37]), obj16),
  });
  return sections(tmp4Result, obj15);
});
const size = fn(2);
let result = size.fileFinishedImporting("modules/channel_list_v2/native/RedesignChannelList.tsx");

export default noop.memo(function ChannelsWithInstrumentation(arg0) {
  const doesLandOnHomeDrawer = useHomeDrawerGesture.useDoesLandOnHomeDrawer();
  const merged = Object.assign(arg0);
  const children = [closure_1_16(ChannelsWrapper, {})];
  let tmp6Result = null;
  if (!doesLandOnHomeDrawer) {
    tmp6Result = closure_1_16(TTIFirstContentfulPaint.TTIFirstContentfulPaint, {
      label: "channel-list",
      checkFocusedScreen: "guilds",
    });
  }
  children[1] = tmp6Result;
  return closure_1_17(collapsedCategories, { children });
});
export const ChannelList = memoResult;
