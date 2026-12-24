// discord_app/modules/game_organizations/useChannelLinkChoiceLinks.tsx
import ChannelStore from "../../stores/ChannelStore.tsx";
import RelationshipStore from "../../stores/RelationshipStore.tsx";
import UserStore from "../../stores/UserStore.tsx";

const require = globalThis.__r;

const require = fn;
let closure_5 = fn(21129).GameOrganizationChannelLinkType;
const size = fn(2);
const result = size.fileFinishedImporting("modules/game_organizations/useChannelLinkChoiceLinks.tsx");

export default function useChannelLinkChoiceLinks(arr, arg1) {
  _require = arr;
  dependencyMap = arg1;
  items = [closure_2, UserStore, items2];
  const items1 = [arr, arg1];
  closure_2 = require("initialize").useStateFromStoresArray(
    items,
    () =>
      closure_0.map((item) => {
        if (null == dependencyMap[item.lobbyId]) {
          return null;
        } else if (tmp.type === constants.NEW) {
          return tmp.new_channel_name;
        } else {
          channel = channel.getChannel(tmp.existing_channel_id);
          let str = "";
          if (null != channel) {
            str = closure_0(6022).computeChannelName(channel, UserStore, items2);
            const obj = closure_0(6022);
          }
          return str;
        }
      }),
    items1,
  );
  items2 = [];
  const item = arr.forEach((lobbyId, index) => {
    if (null != closure_2[index]) {
      const obj = { id: lobbyId.lobbyId, channelName: tmp, chatName: lobbyId.name };
      items2.push(obj);
    }
  });
  return items2;
}
