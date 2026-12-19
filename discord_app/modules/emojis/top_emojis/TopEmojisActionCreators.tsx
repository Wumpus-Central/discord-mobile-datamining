// discord_app/modules/emojis/top_emojis/TopEmojisActionCreators.tsx
import DispatcherDefault from "../../../Dispatcher.tsx";
import Constants from "../../../Constants.tsx";
import size from "../../../../_runtime/metro/00002__.js";

const require = globalThis.__r;

const Endpoints = Constants.Endpoints;
const result = size.fileFinishedImporting("modules/emojis/top_emojis/TopEmojisActionCreators.tsx");

export function fetchTopEmojis(guildId) {
  _require = guildId;
  if (obj.isPseudoGuildId(guildId)) {
    let resolved = Promise.resolve(false);
  } else {
    const obj3 = { type: "TOP_EMOJIS_FETCH", guildId };
    DispatcherDefault.dispatch(obj3);
    const HTTP = require("HTTPUtils").HTTP;
    const obj4 = { url: Endpoints.TOP_EMOJIS_FOR_GUILD(guildId), oldFormErrors: true, rejectWithError: true };
    value = HTTP.get(obj4);
    resolved = value.then(
      (body) => {
        const obj2 = { type: "TOP_EMOJIS_FETCH_SUCCESS", guildId, topEmojisMetadata: null };
        items = body.body.items;
        const mapped = items.map((emojiId) => ({ emojiId: emojiId.emoji_id, rank: emojiId.emoji_rank }));
        obj2.topEmojisMetadata = mapped.sort((rank, rank2) => rank.rank - rank2.rank);
        DispatcherDefault.dispatch(obj2);
        return true;
      },
      () => {
        DispatcherDefault.dispatch({ type: "TOP_EMOJIS_FETCH_FAILURE", guildId });
        return false;
      },
    );
  }
  return resolved;
}
export function updateNewlyAddedLastSeen(guildId, id) {
  DispatcherDefault.dispatch({ type: "NEWLY_ADDED_EMOJI_SEEN_UPDATED" });
  if (tmp4) {
    const obj2 = { type: "NEWLY_ADDED_EMOJI_SEEN_PENDING", guildId, emojiId: id };
    DispatcherDefault.dispatch(obj2);
    const tmpResult = DispatcherDefault;
  }
  tmp4 = null != guildId && null != id;
}
export function updateNewlyAddedEmojiSeenAcknowledged(guildId, emojiId) {
  if (tmp) {
    const obj2 = { type: "NEWLY_ADDED_EMOJI_SEEN_ACKNOWLEDGED", guildId, emojiId };
    DispatcherDefault.dispatch(obj2);
  }
  tmp = null != guildId && null != emojiId;
}
