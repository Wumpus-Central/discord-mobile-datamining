// discord_app/modules/guild_settings/apps/native/GuildSettingsModalLobbiesLinked.tsx
import noop from "../../../../../_runtime/metro/00019__.js";
import RelationshipStore from "../../../../stores/RelationshipStore.tsx";
import UserStore from "../../../../stores/UserStore.tsx";

const require = globalThis.__r;

const require = fn;
function SyncingToGamesItem(channels) {
  channels = channels.channels;
  const isOnlySection = channels.isOnlySection;
  dependencyMap = channels(1509).useNavigation();
  let obj = channels(1509);
  const tmp = channels;
  const getOrFetchApplication = channels(7840).useGetOrFetchApplication(channels.applicationId);
  let tmp5Result = null;
  if (0 !== channels.length) {
    let name;
    if (getOrFetchApplication != null) {
      name = getOrFetchApplication.name;
    }
    let obj3 = {
      title: name,
      hasIcons: true,
      children: channels.map((linkedLobby) => {
        const channel = linkedLobby;
        linkedLobby = linkedLobby.linkedLobby;
        let lobby_name;
        if (linkedLobby != null) {
          lobby_name = linkedLobby.lobby_name;
        }
        let obj = {
          label: channels(6022).computeChannelName(linkedLobby, UserStore, RelationshipStore),
          subLabel: null,
          icon: null,
          arrow: true,
          onPress: null,
        };
        let formatToPlainStringResult;
        if (null != lobby_name) {
          const intl = channels(1114).intl;
          const obj3 = { chatName: lobby_name };
          formatToPlainStringResult = intl.formatToPlainString(channels(1114).t.I73pIg, obj3);
        }
        obj.subLabel = formatToPlainStringResult;
        const obj4 = { IconComponent: null };
        const obj2 = channels(6022);
        obj4.IconComponent = channels(6920).getChannelIconComponent(linkedLobby);
        obj.icon = closure_1_6(channels(7022).TableRow.Icon, obj4);
        obj.onPress = function onPress() {
          const obj = { channel, numScreensToPop: null };
          let num = 1;
          if (isOnlySection) {
            num = 1;
            if (1 === channels.length) {
              num = 2;
            }
          }
          obj.numScreensToPop = num;
          closure_2.push(GuildSettingsSections.EDIT_LINKED_LOBBY, obj);
        };
        return closure_1_6(channels(7022).TableRow, obj, linkedLobby.id);
      }),
    };
    tmp5Result = closure_6(tmp(7113).TableRowGroup, obj3);
  }
  return tmp5Result;
}
const GuildSettingsSections = fn(1071).GuildSettingsSections;
const jsxProd = fn(21);
({ jsx: closure_6, Fragment: metroImportDefault, jsxs: closure_8 } = jsxProd);
const size = fn(2);
const result = size.fileFinishedImporting("modules/guild_settings/apps/native/GuildSettingsModalLobbiesLinked.tsx");

export default function GuildSettingsModalLobbiesLinked(arg0) {
  _require = undefined;
  let keys;
  ({ contentContainerStyle, guildId } = arg0);
  const token = require("useToken").useToken(keys(575).modules.mobile.TABLE_ROW_PADDING);
  const obj = require("useToken");
  const channelsAllowedToUnlink = require("useChannelsAllowedToUnlink").useChannelsAllowedToUnlink(guildId);
  const obj2 = require("useChannelsAllowedToUnlink");
  const groupByResult = keys(12).groupBy(channelsAllowedToUnlink, (linkedLobby) => {
    linkedLobby = linkedLobby.linkedLobby;
    application_id = undefined;
    if (linkedLobby != null) {
      application_id = linkedLobby.application_id;
    }
    return application_id;
  });
  _require = groupByResult;
  keys = Object.keys(groupByResult);
  const obj4 = { children: null };
  const obj5 = { contentContainerStyle: null, children: null };
  const obj3 = keys(12);
  items = [{ paddingTop: keys(575).space.PX_16 }, contentContainerStyle];
  obj5.contentContainerStyle = items;
  const obj6 = { paddingTop: keys(575).space.PX_16 };
  obj5.children = closure_6(require("Stack/Stack").Stack, {
    style: { paddingHorizontal: token },
    spacing: keys(575).space.PX_24,
    children: keys.map((applicationId) =>
      timestampProducer(
        SyncingToGamesItem,
        { applicationId, channels: _undefined[applicationId], isOnlySection: 1 === keys.length },
        applicationId,
      ),
    ),
  });
  const items1 = [closure_6(require("Form").Form, obj5), closure_6(require("NavScrim").NavScrim, {})];
  obj4.children = items1;
  return closure_8(closure_7, obj4);
}
