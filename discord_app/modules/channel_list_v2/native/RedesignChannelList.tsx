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
  const found = found1(19155)(merged.guild).filter(merged(19046).isMobileGuildActionRow);
  let hasItem = found.includes(ChannelListGuildActionRow.GUILD_CONJURE);
  const arr = found1(19155)(merged.guild);
  const tmp4 = merged;
  const isConjureMobileEnabled = merged(9928).useIsConjureMobileEnabled(hasItem, "RedesignChannelList");
  found1 = found;
  if (hasItem) {
    found1 = found;
    if (!isConjureMobileEnabled) {
      found1 = found.filter((item) => item !== constants.GUILD_CONJURE);
    }
  }
  const obj = merged(9928);
  if (hasItem) {
    hasItem = isConjureMobileEnabled;
  }
  const tmp2Result = found1(19158);
  ({ projects, openProjectId } = found1(19158)(merged.guild.id, hasItem));
  const tmp2ResultResult = found1(19158)(merged.guild.id, hasItem);
  ({
    rows: c2,
    gameClaimMarkAsDismissed,
    applicationAccountLinkMarkAsDismissed,
    startApplicationAccountLinkAuthorization,
    accountLinkApplication,
  } = found1(19160)(merged.guild));
  const tmp10 = found1(19160)(merged.guild);
  items = [ChannelListStore];
  const stateFromStoresObject = tmp4(504).useStateFromStoresObject(items, () =>
    ChannelListStore.getGuild(merged.guild.id, { guildActionRows: found1, channelNoticeRows }),
  );
  let tmp14 = null;
  if (shouldRender.shouldRender) {
    const obj2 = {};
    const merged1 = Object.assign(merged);
    obj2.guildChannels = tmp12;
    obj2.guildChannelsVersion = tmp13;
    obj2.gameClaimMarkAsDismissed = gameClaimMarkAsDismissed;
    obj2.applicationAccountLinkMarkAsDismissed = applicationAccountLinkMarkAsDismissed;
    obj2.startApplicationAccountLinkAuthorization = startApplicationAccountLinkAuthorization;
    obj2.accountLinkApplication = accountLinkApplication;
    obj2.conjureProjects = projects;
    obj2.openConjureProjectId = openProjectId;
    tmp14 = closure_16(closure_19, obj2);
  }
  return tmp14;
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
          return closure_16(tmp2(19216).default, obj5);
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
const ChannelListGuildActionRow = fn(10001).ChannelListGuildActionRow;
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
  const conjureProjects = gameClaimMarkAsDismissed.conjureProjects;
  let openConjureProjectId = gameClaimMarkAsDismissed.openConjureProjectId;
  ({ contentInset, style } = gameClaimMarkAsDismissed);
  if (openConjureProjectId === undefined) {
    openConjureProjectId = null;
  }
  const categoryStyles = gameClaimMarkAsDismissed(guildChannels[16]).useCategoryStyles();
  const tmp6 = guild(guildChannels[17])(guild);
  const bannerHeight = tmp6.bannerHeight;
  const bannerWidth = tmp6.bannerWidth;
  const headerHeight = tmp6.headerHeight;
  const fontScale = tmp6.fontScale;
  const listViewportHeight = tmp6.listViewportHeight;
  ({ listTop, listBottom, listPaddingBottom } = tmp6);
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
  let obj3 = guild(guildChannels[18]);
  const obj4 = gameClaimMarkAsDismissed(guildChannels[20]);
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
  const obj5 = gameClaimMarkAsDismissed(guildChannels[21]);
  const recentlyActiveChannelsEnabled = gameClaimMarkAsDismissed(guildChannels[25]).useRecentlyActiveChannelsEnabled();
  const obj6 = gameClaimMarkAsDismissed(guildChannels[25]);
  const items3 = [categoryStyles];
  const items4 = [guild.id];
  const stateFromStores = gameClaimMarkAsDismissed(guildChannels[26]).useStateFromStores(
    items3,
    () => SortedVoiceStateStore.getVoiceStates(guild.id),
    items4,
  );
  const obj7 = gameClaimMarkAsDismissed(guildChannels[26]);
  const optInEnabledForGuild = gameClaimMarkAsDismissed(guildChannels[27]).useOptInEnabledForGuild(guild.id);
  const obj8 = gameClaimMarkAsDismissed(guildChannels[27]);
  const guildLiveChannelNoticeInfo = gameClaimMarkAsDismissed(guildChannels[28]).useGuildLiveChannelNoticeInfo(
    guild.id,
  );
  const obj9 = gameClaimMarkAsDismissed(guildChannels[28]);
  const scaledLiveChannelNoticeHeight = gameClaimMarkAsDismissed(guildChannels[29]).getScaledLiveChannelNoticeHeight(
    fontScale,
    guildLiveChannelNoticeInfo,
  );
  closure_129_0 = ref;
  const obj10 = gameClaimMarkAsDismissed(guildChannels[29]);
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
  let num;
  if (conjureProjects != null) {
    num = conjureProjects.length;
  }
  if (num == null) {
    num = 0;
  }
  const items7 = [
    guildChannels,
    fontScale,
    stateFromStores,
    scaledLiveChannelNoticeHeight,
    favoritesSuggestionsNoticeHeight,
    listViewportHeight,
    num,
  ];
  const items8 = [
    guildChannels,
    selectedChannelId,
    guild,
    gameClaimMarkAsDismissed,
    applicationAccountLinkMarkAsDismissed,
    startApplicationAccountLinkAuthorization,
    accountLinkApplication,
    conjureProjects,
    openConjureProjectId,
  ];
  const callback5 = obj2.useCallback((section, row) => {
    const channelListItemSize = renderRedesignChannelListItem.getChannelListItemSize({
      guildChannels,
      section,
      row,
      fontScale,
      voiceStates: stateFromStores,
      liveChannelNoticeHeight: scaledLiveChannelNoticeHeight,
      favoritesSuggestionsNoticeHeight,
      listViewportHeight,
      conjureProjectCount: num,
    });
    return roundToNearestPixelDefault(channelListItemSize);
  }, items7);
  const items9 = [guildChannels, fontScale, callback4];
  const callback6 = obj2.useCallback((section, row) => {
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
        conjureProjects,
        openConjureProjectId,
      }),
    };
    return closure_2_16(View, obj);
  }, items8);
  const items10 = [guildChannels, recentlyActiveChannelsEnabled, callback4, categoryStyles];
  const callback7 = obj2.useCallback((section) => {
    const channelListSectionHeaderSize = renderRedesignChannelListItem.getChannelListSectionHeaderSize(
      guildChannels,
      section,
      fontScale,
      callback4(section),
    );
    return roundToNearestPixelDefault(channelListSectionHeaderSize);
  }, items9);
  const items11 = [guildChannels, optInEnabledForGuild, stateFromStores, selectedChannelId, selectedVoiceChannelId];
  const callback8 = obj2.useCallback(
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
  const callback9 = obj2.useCallback((section) => {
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
  const callback10 = obj2.useCallback((section) => {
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
  const memo = obj2.useMemo(() => 0 === sections.reduce((acc, item) => acc + item, 0), items13);
  const callback11 = obj2.useCallback(
    (arg0, arg1, arg2) => renderRedesignChannelListItem.getFastListRecyclerKey(guildChannels, arg0, arg1, arg2),
    items14,
  );
  const context = obj2.useContext(tmp5(tmp3[33]));
  const obj11 = gameClaimMarkAsDismissed(guildChannels[12]);
  const youBarTotalHeight = gameClaimMarkAsDismissed(guildChannels[34]).useYouBarTotalHeight(16);
  const tmp2Result = gameClaimMarkAsDismissed(guildChannels[34]);
  const obj12 = {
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
  const tmp2Result4 = gameClaimMarkAsDismissed(guildChannels[34]);
  let row;
  if (!tmp2Result5.isGameCommunityServerPreview(id)) {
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
  obj12.initialScrollItem = row;
  tmp2Result5 = gameClaimMarkAsDismissed(guildChannels[15]);
  let section;
  if (!tmp2Result6.isGameCommunityServerPreview(id)) {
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
  obj12.initialScrollSection = section;
  obj12.insetEnd = youBarTotalHeight;
  obj12.listViewportHeight = listViewportHeight;
  obj12.onEndReached = callback3;
  let tmp42;
  if (isHomeDrawerEnabled) {
    tmp42 = callback;
  }
  obj12.onScroll = tmp42;
  obj12.onScrollWorklet = externalScrollEventHandler;
  obj12.renderAccessory = callback1;
  obj12.renderHeader = callback2;
  obj12.renderItem = callback6;
  obj12.renderSectionFooter = callback10;
  obj12.renderSectionHeader = callback8;
  obj12.scrollIndicatorInsetBottom = youBarTotalHeight1;
  obj12.sections = sections;
  obj12.waitFor = context;
  const obj13 = { profile: null, children: null };
  tmp2Result6 = gameClaimMarkAsDismissed(guildChannels[15]);
  obj13.profile = gameClaimMarkAsDismissed(guildChannels[35]).Profiles.Channels;
  const obj14 = { style, contentInset, children: null };
  const tmp45 = ref;
  const tmp5Result = guild(guildChannels[35]);
  const items15 = [listViewportHeight(guild(guildChannels[38]), { guild })];
  if (memo) {
    const obj15 = { guild };
    let tmp43Result = tmp43(tmp5(tmp3[39]), obj15);
  } else {
    const obj16 = { ref, drawDistanceMode: config.drawDistance };
    const merged = Object.assign(obj12);
    tmp43Result = tmp43(tmp5("legend" === list ? tmp3[40] : tmp3[41]), obj16, guild.id);
    const tmp5Result4 = tmp5("legend" === list ? tmp3[40] : tmp3[41]);
  }
  const tmp5Result3 = guild(guildChannels[37]);
  items15[1] = tmp43Result;
  obj14.children = items15;
  obj13.children = listViewportHeight(gameClaimMarkAsDismissed(guildChannels[36]).LayerScope, {
    children: tmp45(guild(guildChannels[37]), obj14),
  });
  return listViewportHeight(tmp5Result, obj13);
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
