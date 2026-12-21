// discord_app/modules/main_tabs_v2/native/channel/header/GuildChannelHeader.tsx
import nativeDefault from "../../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../../intl/index.native.tsx";
import HelpdeskUtilsDefault from "../../../../../utils/HelpdeskUtils.tsx";
import useChannelName from "../../../../channel/useChannelName.tsx";
import utils_ChannelUtils from "../../../../../utils/native/ChannelUtils.tsx";
import ChannelHeader from "ChannelHeader.tsx";
import openConjureAppChannelSheetDefault from "../../../../conjure/app_channel/native/openConjureAppChannelSheet.tsx";
import _slicedToArray from "../../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../../_runtime/metro/00019__.js";
import ChannelMemberCountStore from "../../../../channel/ChannelMemberCountStore.tsx";
import GatewayConnectionStore from "../../../../gateway/GatewayConnectionStore.tsx";
import ChannelMemberStore from "../../../../../stores/ChannelMemberStore.tsx";
import ChannelStore from "../../../../../stores/ChannelStore.tsx";
import GuildMemberCountStore from "../../../../../stores/GuildMemberCountStore.tsx";
import GuildStore from "../../../../../stores/GuildStore.tsx";
import RelationshipStore from "../../../../../stores/RelationshipStore.tsx";
import UserStore from "../../../../../stores/UserStore.tsx";

require = fn;
function GuildChannelMemberCount(channel) {
  channel = channel.channel;
  let flag = channel.withSeparator;
  if (flag === undefined) {
    flag = false;
  }
  const token = channel(5818).useToken(nativeDefault.modules.mobile.CHANNEL_HEADER_ICON_SIZE);
  let obj = channel(5818);
  items = [ChannelMemberStore, ChannelMemberCountStore];
  const stateFromStoresObject = channel(504).useStateFromStoresObject(items, () => {
    let flag = false;
    let flag2 = false;
    let num = 0;
    let num2 = 0;
    for (const item10021 of tmp) {
      let tmp3 = 0 !== item10021.count;
      if (tmp3) {
        tmp3 = item10021.id !== constants3.UNKNOWN;
      }
      if (tmp3) {
        flag = true;
        num = num + item10021.count;
        if (item10021.id === constants3.OFFLINE) {
          flag2 = true;
        } else {
          num2 = num2 + item10021.count;
        }
      }
      continue;
    }
    if (flag) {
      let tmp15 = null;
      if (flag2) {
        tmp15 = num;
      }
      const obj = { total: tmp15, online: num2 };
      let memberCount = obj;
    } else {
      memberCount = ChannelMemberCountStore.getMemberCount(channel.id);
    }
    return memberCount;
  });
  ({ online, total } = stateFromStoresObject);
  const items1 = [,];
  ({ guild_id: arr2[0], id: arr2[1] } = channel);
  const effect = noop.useEffect(() => {
    const count = ChannelMemberCountStore.requestCount(channel.guild_id, channel.id);
  }, items1);
  if (null == total) {
    const tmpResult = tmp(12124);
    return tmpResult.renderMemberCountText(online, total, flag, tmp(7056).ICON_SIZE[token]);
  }
  const obj2 = channel(504);
}
function computeVisibleChannelName(channel) {
  channel = channel.channel;
  ({ guildId, showCreateThread, isConnected } = channel);
  if (obj.shouldNSFWGateGuild(guildId)) {
    const intl3 = util.intl;
    let stringResult = intl3.string(util.t.HbPHt1);
  } else if (showCreateThread) {
    const intl2 = util.intl;
    stringResult = intl2.string(util.t["4WNcpu"]);
  } else if (null == channel) {
    const intl = util.intl;
    const string = intl.string;
    let ai6Lbr = util.t;
    if (isConnected) {
      ai6Lbr = ai6Lbr.ai6Lbr;
      let stringResult1 = string(ai6Lbr);
    } else {
      stringResult1 = string(ai6Lbr.ZTNur7);
    }
  } else {
    stringResult = useChannelName.computeChannelName(channel, UserStore, RelationshipStore);
    const tmpResult = useChannelName;
  }
  return stringResult;
}
function ChannelLinkedLobbyCoachmark(guild) {
  guild = guild.guild;
  const channel = guild.channel;
  _slicedToArray = undefined;
  items = [guild(5135).DismissibleContent.CHANNEL_LINKED_LOBBY_EDUCATION_TOOLTIP];
  const tmp = _slicedToArray(guild(9797).useSelectedDismissibleContent(items, { bypassAutoDismiss: true }), 2);
  dependencyMap = tmp2;
  const tmp3 = tmp[0] === guild(5135).DismissibleContent.CHANNEL_LINKED_LOBBY_EDUCATION_TOOLTIP;
  _slicedToArray = tmp3;
  const items1 = [channel, guild, tmp[1], tmp3];
  const memo = noop.useMemo(() => {
    const obj = {
      title: null,
      description: null,
      visible: null,
      position: "bottom",
      offsetY: 15,
      onDismiss: null,
      imgSource: null,
    };
    const intl = util.intl;
    obj.title = intl.string(util.t.YIVr4B);
    const intl2 = util.intl;
    const obj2 = { helpdeskArticle: HelpdeskUtilsDefault.getArticleURL(constants2.LINKED_LOBBIES) };
    obj.description = intl2.format(util.t.w8VWRT, obj2);
    let linkedLobby;
    if (channel != null) {
      linkedLobby = channel.linkedLobby;
    }
    obj.visible = null != linkedLobby && closure_3;
    obj.onDismiss = function onDismiss() {
      return closure_1_2(constants.USER_DISMISS);
    };
    let channelIconWithGuild;
    if (null != channel) {
      channelIconWithGuild = utils_ChannelUtils.getChannelIconWithGuild(channel, guild);
      const tmpResult = utils_ChannelUtils;
    }
    obj.imgSource = channelIconWithGuild;
    return obj;
  }, items1);
  let obj = guild(9797);
  const coachmark = guild(11865).useCoachmark(guild.iconRef, memo);
  return null;
}
const View = fn(17).View;
const THREAD_CHANNEL_TYPES = fn(5154).THREAD_CHANNEL_TYPES;
const Constants = fn(1071);
({ ChannelTypes: closure_15, HelpdeskArticles: closure_16, StatusTypes: closure_17 } = Constants);
const ContentDismissActionType = fn(5146).ContentDismissActionType;
const jsxProd = fn(21);
({ jsx: closure_19, Fragment: closure_20, jsxs: closure_21 } = jsxProd);
const size = fn(2);
let result = size.fileFinishedImporting("modules/main_tabs_v2/native/channel/header/GuildChannelHeader.tsx");

export default noop.memo(function GuildChannelHeader(channelId) {
  channelId = channelId.channelId;
  const screenIndex = channelId.screenIndex;
  const guildId = channelId.guildId;
  ({ pressable, isGuildMemberCountVisible, showCreateThread } = channelId);
  let stateFromStores;
  let isConjureChannelCandidate;
  const ref = stateFromStores.useRef(null);
  items = [ChannelStore];
  stateFromStores = channelId(guildId[17]).useStateFromStores(items, () => ChannelStore.getChannel(channelId));
  let obj = stateFromStores;
  const obj2 = channelId(guildId[17]);
  const items1 = [GatewayConnectionStore];
  const stateFromStores1 = channelId(guildId[17]).useStateFromStores(items1, () =>
    GatewayConnectionStore.isConnected(),
  );
  let parentChannelId = screenIndex(guildId[33])(channelId);
  const obj4 = channelId(guildId[17]);
  const items2 = [ChannelStore];
  const stateFromStores2 = channelId(guildId[17]).useStateFromStores(items2, () => {
    if (null != stateFromStores) {
      if (!showCreateThread) {
        if (null != stateFromStores) {
          if (null != stateFromStores.parent_id) {
            if (THREAD_CHANNEL_TYPES.has(stateFromStores.type)) {
              let channel = ChannelStore.getChannel(stateFromStores.parent_id);
            }
          }
        }
      }
      return channel;
    }
    parentChannelId = undefined;
    if (parentChannelId != null) {
      parentChannelId = parentChannelId.parentChannelId;
    }
    channel = ChannelStore.getChannel(parentChannelId);
  });
  if (pressable) {
    pressable = null != stateFromStores;
  }
  if (pressable) {
    pressable = !showCreateThread;
  }
  const obj5 = channelId(guildId[17]);
  const items3 = [GuildStore];
  const stateFromStores3 = channelId(guildId[17]).useStateFromStores(items3, () => GuildStore.getGuild(guildId));
  let type;
  if (stateFromStores != null) {
    type = stateFromStores.type;
  }
  let tmp11 = type === constants.GUILD_APP && !showCreateThread;
  if (tmp11) {
    tmp11 = "channel-secondary-view-chat" !== screenIndex;
  }
  let renderChannelIconResult = null;
  if (null != stateFromStores) {
    renderChannelIconResult = null;
    if (!showCreateThread) {
      renderChannelIconResult = null;
      if (!tmp11) {
        renderChannelIconResult = tmp2(tmp3[18]).renderChannelIcon(stateFromStores, stateFromStores3);
        const tmp2Result14 = tmp2(tmp3[18]);
      }
    }
  }
  const tmp2Result = channelId(guildId[17]);
  let type1;
  if (stateFromStores != null) {
    type1 = stateFromStores.type;
  }
  let tmp14 = null;
  if (type1 === constants.GUILD_APP) {
    tmp14 = null;
    if (!showCreateThread) {
      tmp14 = stateFromStores;
    }
  }
  isConjureChannelCandidate = channelId(guildId[34]).useIsConjureChannelCandidate(tmp14, "GuildChannelHeader");
  closure_129_0 = guildId;
  const tmp17 = !isGuildMemberCountVisible;
  const tmp2Result15 = channelId(guildId[34]);
  const token = channelId(guildId[15]).useToken(tmp6(tmp3[16]).modules.mobile.CHANNEL_HEADER_ICON_SIZE);
  const tmp2Result16 = channelId(guildId[15]);
  const items4 = [GatewayConnectionStore];
  const tmp2Result17 = channelId(guildId[17]);
  const tmp20 = computeVisibleChannelName({
    channel: stateFromStores,
    guildId,
    showCreateThread,
    isConnected: channelId(guildId[17]).useStateFromStores(items4, () => GatewayConnectionStore.isConnected()),
  });
  const obj3 = {
    channel: stateFromStores,
    guildId,
    showCreateThread,
    isConnected: channelId(guildId[17]).useStateFromStores(items4, () => GatewayConnectionStore.isConnected()),
  };
  const shouldNSFWGateGuildResult = channelId(guildId[20]).shouldNSFWGateGuild(guildId);
  let tmp22 = !shouldNSFWGateGuildResult;
  if (!shouldNSFWGateGuildResult) {
    let tmp23 = showCreateThread;
    if (!showCreateThread) {
      let isThreadResult;
      if (stateFromStores != null) {
        isThreadResult = stateFromStores.isThread();
      }
      tmp23 = isThreadResult;
    }
    tmp22 = tmp23;
  }
  const intl = tmp2(tmp3[21]).intl;
  const t = tmp2(tmp3[21]).t;
  const formatToPlainStringResult = intl.formatToPlainString(tmp22 ? t["OkzL+Q"] : t.UbNmGc, { channelName: tmp20 });
  if (tmp22) {
    if (null != stateFromStores2) {
      let result = tmp2(tmp3[18]).renderParentChannelSubTitle(stateFromStores2);
      const tmp2Result19 = tmp2(tmp3[18]);
    }
  }
  const tmp2Result18 = channelId(guildId[20]);
  const items5 = [GuildMemberCountStore];
  let num = channelId(guildId[17]).useStateFromStores(items5, () => GuildMemberCountStore.getMemberCount(channelId));
  if (num == null) {
    num = 0;
  }
  const tmp2Result20 = channelId(guildId[17]);
  let id;
  if (stateFromStores != null) {
    id = stateFromStores.id;
  }
  let isForumLikeChannelResult;
  const shouldChannelShowLoadingIndicator = channelId(guildId[23]).useShouldChannelShowLoadingIndicator(id);
  if (stateFromStores != null) {
    isForumLikeChannelResult = stateFromStores.isForumLikeChannel();
  }
  let tmp30 = !isForumLikeChannelResult;
  if (!isForumLikeChannelResult) {
    tmp30 = shouldChannelShowLoadingIndicator;
  }
  const tmp2Result21 = channelId(guildId[23]);
  let tmp31 = null;
  if (!showCreateThread) {
    tmp31 = null;
    if (!tmp11) {
      tmp31 = stateFromStores;
    }
  }
  let isPinotChannelLabelVisible = channelId(guildId[24]).useIsPinotChannelLabelVisible(
    tmp31,
    "mobile_channel_header_label",
  );
  const tmp2Result22 = channelId(guildId[24]);
  let tmp33 = null;
  if (tmp11) {
    tmp33 = stateFromStores;
  }
  const appChannelApplication = channelId(guildId[25]).useAppChannelApplication(tmp33);
  if (tmp11) {
    let name;
    if (appChannelApplication != null) {
      name = appChannelApplication.name;
    }
    let tmp49;
    if (null != name) {
      if (tmp6(tmp3[26])(name) !== tmp20) {
        tmp49 = name;
      }
    }
    const obj6 = { node: null, hasSubtitle: null, accessibilitySubtitle: null };
    const obj7 = {
      application: appChannelApplication,
      title: tmp20,
      accessibleTitle: formatToPlainStringResult,
      subtitle: tmp49,
      disableArrow: tmp16,
    };
    obj6.node = closure_19(tmp2(tmp3[18]).AppChannelTitle, obj7);
    obj6.hasSubtitle = null != tmp49;
    obj6.accessibilitySubtitle = tmp49;
    let obj11 = obj6;
  } else {
    if (isPinotChannelLabelVisible) {
      isPinotChannelLabelVisible = !tmp30;
    }
    let tmp35 = !tmp17;
    if (isGuildMemberCountVisible) {
      tmp35 = !isPinotChannelLabelVisible;
    }
    if (tmp35) {
      tmp35 = num < 500;
    }
    if (tmp35) {
      tmp35 = null != stateFromStores;
    }
    if (tmp35) {
      tmp35 = !stateFromStores.isThread();
    }
    if (tmp35) {
      const items6 = [,];
      ({ GUILD_DIRECTORY: arr7[0], GUILD_FORUM: arr7[1] } = constants);
      tmp35 = !items6.includes(stateFromStores.type);
    }
    if (tmp35) {
      tmp35 = !showCreateThread;
    }
    if (tmp30) {
      let tmp36Result = closure_19(tmp2(tmp3[23]).ChannelHeaderLoadingIndicator, {});
    } else {
      let tmp38 = tmp35;
      if (tmp35) {
        const obj8 = { channel: stateFromStores, withSeparator: null != result };
        tmp38 = closure_19(GuildChannelMemberCount, obj8);
      }
      const items7 = [tmp38, null != stateFromStores2 && result, ,];
      let tmp41 = null;
      if (isPinotChannelLabelVisible) {
        tmp41 = null;
        if (null != result) {
          tmp41 = closure_19(tmp2(tmp3[27]).Text, {
            variant: "body-sm/medium",
            color: "text-subtle",
            children: "\u2022",
          });
        }
      }
      items7[2] = tmp41;
      let tmp44Result = null;
      if (isPinotChannelLabelVisible) {
        tmp44Result = null;
        if (null != stateFromStores) {
          const obj9 = { channel: stateFromStores, insetStart: null };
          let num3 = 0;
          if (null == result) {
            num3 = tmp2(tmp3[19]).ICON_SIZE[token] + tmp6(tmp3[16]).space.PX_4;
          }
          obj9.insetStart = num3;
          tmp44Result = closure_19(tmp2(tmp3[24]).PinotChannelLabel, obj9);
        }
      }
      const obj10 = { children: null };
      items7[3] = tmp44Result;
      obj10.children = items7;
      tmp36Result = closure_21(closure_20, obj10);
    }
    obj11 = { node: null, hasSubtitle: null, accessibilitySubtitle: null };
    const obj12 = {
      accessibleTitle: formatToPlainStringResult,
      subtitle: tmp36Result,
      disableArrow: tmp16,
      guildId,
      icon: renderChannelIconResult,
    };
    obj11.node = tmp2(tmp3[18]).renderChannelTitle(tmp20, obj12);
    if (!tmp30) {
      tmp30 = tmp35;
    }
    if (!tmp30) {
      tmp30 = null != result;
    }
    if (!tmp30) {
      tmp30 = isPinotChannelLabelVisible;
    }
    obj11.hasSubtitle = tmp30;
    let pinotChannelLabelText;
    if (isPinotChannelLabelVisible) {
      pinotChannelLabelText = tmp2(tmp3[24]).getPinotChannelLabelText();
      const tmp2Result25 = tmp2(tmp3[24]);
    }
    obj11.accessibilitySubtitle = pinotChannelLabelText;
    const tmp2Result24 = tmp2(tmp3[18]);
  }
  const items8 = [channelId, screenIndex, isConjureChannelCandidate];
  ({ node, hasSubtitle, accessibilitySubtitle } = obj11);
  const callback = obj.useCallback(() => {
    if (isConjureChannelCandidate) {
      openConjureAppChannelSheetDefault(channelId);
    } else {
      const result = ChannelHeader.navigateToChannelDetails(channelId, screenIndex, "guild-channel-header-title");
    }
  }, items8);
  let tmp54 = null;
  if (null != stateFromStores3) {
    let linkedLobby;
    if (stateFromStores != null) {
      linkedLobby = stateFromStores.linkedLobby;
    }
    tmp54 = null;
    if (null != linkedLobby) {
      const obj13 = { ref, children: null };
      const obj14 = { iconRef: ref, guild: stateFromStores3, channel: stateFromStores };
      obj13.children = closure_19(ChannelLinkedLobbyCoachmark, obj14);
      tmp54 = closure_19(parentChannelId, obj13);
    }
  }
  const obj15 = { children: null };
  const items9 = [tmp54, node];
  obj15.children = items9;
  const tmp52Result = closure_21(closure_20, obj15);
  if (null == stateFromStores) {
    if (pressable) {
      let num4 = 24;
      if (hasSubtitle) {
        num4 = 44;
      }
      const obj16 = { children: null };
      const tmp2Result26 = tmp2(tmp3[18]);
      obj16.children = tmp2Result26.renderTitleWrapper(tmp52Result, callback, undefined, num4);
      return closure_19(closure_20, obj16);
    } else {
      return tmp52Result;
    }
  } else {
    const obj17 = { channel: stateFromStores, guildId, showCreateThread, isConnected: stateFromStores1 };
    let items10 = [computeVisibleChannelName(obj17), accessibilitySubtitle];
    const intl2 = tmp2(tmp3[21]).intl;
    let join = intl2.string;
    const t2 = tmp2(tmp3[21]).t;
    items10[2] = join(isConjureChannelCandidate ? t2.OBr7Cw : t2.x87QCk);
    items10 = items10.filter((item) => null != item);
    join = items10.join;
    const joined = join(", ");
  }
  const tmp2Result23 = channelId(guildId[25]);
});
