// discord_app/modules/guild_onboarding_home/native/GuildHomeResources.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import router_utils from "../../routing/router_utils.tsx";
import FastImageDefault from "../../../components_native/common/FastImage.tsx";
import MessageActionCreatorsDefault from "../../../actions/MessageActionCreators.tsx";
import GuildOnboardingHomeActionCreators from "../GuildOnboardingHomeActionCreators.tsx";
import useResourceChannelsDefault from "../useResourceChannels.tsx";
import _modDef19048 from "../../../../discord_assets/assets/images/native/guild_onboarding_home/server_guide_empty-2x.png.js";
import _modDef19049 from "../../../../discord_assets/assets/images/native/guild_onboarding_home/server_guide_empty-3x.png.js";
import noop from "../../../../_runtime/metro/00019__.js";
import ChannelStore from "../../../stores/ChannelStore.tsx";
import GuildChannelStore from "../../../stores/GuildChannelStore.tsx";
import MessageStore from "../../../stores/MessageStore.tsx";
import PermissionStore from "../../../stores/PermissionStore.tsx";

require = fn;
function ResourceChannelRow(channelId) {
  channelId = channelId.channelId;
  ({ title, icon, description } = channelId);
  dependencyMap = undefined;
  const tmp = closure_14();
  items = [ChannelStore];
  const stateFromStores = channelId(504).useStateFromStores(items, () => ChannelStore.getChannel(channelId));
  obj = channelId(504);
  const items1 = [PermissionStore];
  const stateFromStores1 = channelId(504).useStateFromStores(items1, () =>
    PermissionStore.can(constants.VIEW_CHANNEL, stateFromStores),
  );
  let obj2 = channelId(504);
  const items2 = [MessageStore];
  const stateFromStores2 = channelId(504).useStateFromStores(items2, () => MessageStore.getMessages(channelId));
  const firstResult = stateFromStores2.first();
  const obj3 = channelId(504);
  const forumPostMediaProperties = channelId(9007).useForumPostMediaProperties(firstResult, false);
  const obj5 = channelId(9007);
  let length;
  const firstMediaIsEmbed = channelId(9007).useFirstMediaIsEmbed(firstResult, false);
  if (forumPostMediaProperties != null) {
    length = forumPostMediaProperties.length;
  }
  let first = null;
  if (length > 0) {
    first = forumPostMediaProperties[0];
  }
  const obj6 = channelId(9007);
  let flag = channelId(12471).useSharedMediaProps({ channel: stateFromStores, media: first }).shouldObscure;
  const tmp11 = stateFromStores(19050)(firstResult);
  const tmp12 =
    null != stateFromStores &&
    null == stateFromStores2.first() &&
    !stateFromStores2.loadingMore &&
    !stateFromStores2.ready &&
    !stateFromStores2.hasFetched;
  dependencyMap = tmp12;
  const items3 = [channelId, tmp12];
  const effect = noop.useEffect(() => {
    if (closure_2) {
      const obj2 = { channelId, after: channelId, limit: 5 };
      const messages = MessageActionCreatorsDefault.fetchMessages(obj2);
    }
  }, items3);
  [][0] = stateFromStores;
  if (null != stateFromStores) {
    if (stateFromStores1) {
      const obj4 = { channelId: stateFromStores.id, icon };
      const resourceChannelIconURL = tmp10(1416).getResourceChannelIconURL(obj4);
      const obj7 = { onPress: tmp14, style: tmp.channelContainer, children: null };
      const obj8 = { style: tmp.textContent, children: null };
      const obj9 = { variant: "heading-sm/semibold", color: "mobile-text-heading-primary", children: title };
      const items4 = [closure_11(tmp2(5762).Text, obj9), ,];
      let tmp19Result = tmp16;
      if (null == description || 0 === description.length) {
        tmp19Result = null != tmp11;
      }
      if (tmp19Result) {
        const obj10 = {
          variant: "body-sm/normal",
          color: "text-default",
          style: tmp.messageContent,
          lineClamp: 3,
          ellipsizeMode: "tail",
          children: null,
        };
        ({ guild_id: obj15.guildId, id: obj15.channelId } = stateFromStores);
        obj10.children = tmp10(6724).parse(tmp11, true, { guildId: null, channelId: null });
        tmp19Result = closure_11(tmp2(5762).Text, obj10);
        const obj11 = { guildId: null, channelId: null };
        const tmp10Result4 = tmp10(6724);
      }
      items4[1] = tmp19Result;
      let tmp19Result4 = !tmp16;
      if (!(null == description || 0 === description.length)) {
        const obj12 = {
          variant: "body-sm/normal",
          color: "text-default",
          style: tmp.messageContent,
          lineClamp: 3,
          ellipsizeMode: "tail",
          children: null,
        };
        ({ guild_id: obj18.guildId, id: obj18.channelId } = stateFromStores);
        obj12.children = tmp10(6724).parse(description, true, { guildId: null, channelId: null });
        tmp19Result4 = closure_11(tmp2(5762).Text, obj12);
        const obj13 = { guildId: null, channelId: null };
        const tmp10Result5 = tmp10(6724);
      }
      items4[2] = tmp19Result4;
      obj8.children = items4;
      const items5 = [closure_12(View, obj8), ,];
      let tmp19Result5 = null;
      if (null != icon) {
        tmp19Result5 = null;
        if (null != resourceChannelIconURL) {
          const obj14 = { accessible: false, accessibilityLabel: null, source: null, style: null };
          const intl = tmp2(1113).intl;
          const obj16 = { name: title };
          obj14.accessibilityLabel = intl.formatToPlainString(tmp2(1113).t.j0PnmZ, obj16);
          const obj17 = { uri: resourceChannelIconURL };
          obj14.source = obj17;
          obj14.style = tmp.icon;
          tmp19Result5 = closure_11(tmp10(5958), obj14);
          const tmp10Result6 = tmp10(5958);
        }
      }
      items5[1] = tmp19Result5;
      let tmp19Result6 = null;
      if (null == resourceChannelIconURL) {
        tmp19Result6 = null;
        if (null != firstResult) {
          let blocked;
          if (firstResult != null) {
            blocked = firstResult.blocked;
          }
          tmp19Result6 = null;
          if (!blocked) {
            tmp19Result6 = null;
            if (null != first) {
              const obj19 = {
                channel: stateFromStores,
                media: first,
                isEmbed: firstMediaIsEmbed,
                embedLeftBorderColor: null,
                firstMessageId: null,
                containerStyle: null,
              };
              if (flag == null) {
                flag = false;
              }
              obj19.embedLeftBorderColor = tmp2(9007).getEmbedColor(firstResult, flag);
              let id;
              if (firstResult != null) {
                id = firstResult.id;
              }
              obj19.firstMessageId = id;
              obj19.containerStyle = tmp.thumbnail;
              tmp19Result6 = closure_11(tmp2(12471).ForumPostMediaThumbnail, obj19);
              const tmp2Result2 = tmp2(9007);
            }
          }
        }
      }
      items5[2] = tmp19Result6;
      obj7.children = items5;
      return closure_12(tmp2(6866).PressableOpacity, obj7);
    }
  }
  return null;
}
const View = fn(17).View;
const Constants = fn(1071);
({ Permissions: closure_9, Routes: closure_10 } = Constants);
const jsxProd = fn(21);
({ jsx: closure_11, jsxs: closure_12 } = jsxProd);
let obj = { 1: null, 2: { uri: _modDef19048 }, 3: null };
let obj2 = { uri: _modDef19048 };
obj[2] = { uri: _modDef19048 };
let obj3 = { uri: _modDef19048 };
obj[3] = { uri: _modDef19049 };
const createStyles = fn(5244);
let obj6 = {
  container: { paddingHorizontal: 12, display: "flex", flexDirection: "column", alignItems: "center" },
  emptyStateContainer: { padding: 20, display: "flex", flexDirection: "column", alignItems: "center" },
  channelContainer: null,
  messageContent: null,
  textContent: null,
  thumbnail: null,
  emptyStateImage: null,
  icon: null,
};
let obj4 = { uri: _modDef19049 };
obj6.channelContainer = {
  backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW,
  marginBottom: 8,
  padding: 12,
  borderRadius: nativeDefault.radii.sm,
  display: "flex",
  flexDirection: "row",
  alignItems: "flex-start",
};
obj6.messageContent = { marginTop: 8 };
obj6.textContent = { flex: 1 };
obj6.thumbnail = { marginLeft: 8 };
obj6.emptyStateImage = { marginTop: 12, marginBottom: 20, width: 223, aspectRatio: 1.5308924485125859 };
obj6.icon = { width: 72, height: 72 };
let closure_14 = createStyles.createStyles(obj6);
const size = fn(2);
const result = size.fileFinishedImporting("modules/guild_onboarding_home/native/GuildHomeResources.tsx");

export default function GuildHomeResources(guildId) {
  guildId = guildId.guildId;
  const tmp = closure_14();
  const arr = useResourceChannelsDefault(guildId);
  if (0 === arr.length) {
    const obj2 = { style: tmp.emptyStateContainer, children: null };
    const obj3 = { variant: "heading-xl/semibold", color: "mobile-text-heading-primary", children: null };
    const intl = guildId(1113).intl;
    obj3.children = intl.string(guildId(1113).t.owvC9U);
    items = [closure_11(guildId(5762).Heading, obj3), ,];
    const obj4 = { style: tmp.emptyStateImage, source: null };
    const tmp2Result = FastImageDefault;
    obj4.source = guildId(6957).getAssetSource(obj);
    items[1] = closure_11(tmp2Result, obj4);
    const obj6 = {
      onPress() {
        const defaultChannel = GuildChannelStore.getDefaultChannel(guildId);
        if (null != defaultChannel) {
          router_utils.transitionTo(refs.CHANNEL(guildId, defaultChannel.id));
        }
      },
      text: null,
    };
    const intl2 = guildId(1113).intl;
    obj6.text = intl2.string(guildId(1113).t["3iCBUn"]);
    items[2] = closure_11(guildId(5776).Button, obj6);
    obj2.children = items;
    let tmp6 = closure_12(View, obj2);
    const obj5 = guildId(6957);
  } else {
    obj = {
      style: tmp.container,
      children: arr.map((channelId) =>
        closure_1_11(
          ResourceChannelRow,
          {
            channelId: channelId.channelId,
            title: channelId.title,
            icon: channelId.icon,
            description: channelId.description,
          },
          "resource-" + channelId.channelId,
        ),
      ),
    };
    tmp6 = closure_11(View, obj);
  }
  return tmp6;
}
