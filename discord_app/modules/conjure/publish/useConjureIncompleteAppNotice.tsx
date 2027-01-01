// discord_app/modules/conjure/publish/useConjureIncompleteAppNotice.tsx
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";
import GuildStore from "../../../stores/GuildStore.tsx";

const require = globalThis.__r;

const require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/publish/useConjureIncompleteAppNotice.tsx");

export default function useConjureIncompleteAppNotice(projectId1) {
  _require = projectId1;
  const conjureMoveSettlingState = require("conjureMoveSettling").useConjureMoveSettlingState(projectId1);
  const tmp5 = guildId(11090)(projectId1);
  guildId = undefined;
  if (tmp5 != null) {
    guildId = tmp5.guildId;
  }
  if (guildId == null) {
    guildId = null;
  }
  const obj = require("conjureMoveSettling");
  items = [GuildStore];
  const stateFromStores = require("initialize").useStateFromStores(items, () => {
    let tmp2 = null;
    if (null != guildId) {
      const guild = GuildStore.getGuild(tmp);
      let name;
      if (guild != null) {
        name = guild.name;
      }
      if (name == null) {
        name = null;
      }
      tmp2 = name;
    }
    return tmp2;
  });
  const tmp8 = _slicedToArray(noop.useState(null), 2);
  dependencyMap = tmp8[1];
  let missingSurface;
  if (tmp5 != null) {
    missingSurface = tmp5.missingSurface;
  }
  if (missingSurface == null) {
    missingSurface = null;
  }
  let tmp10 = null;
  if (null != missingSurface) {
    tmp10 = null;
    if (tmp8[0] !== projectId1) {
      tmp10 = null;
      if ("settling" !== conjureMoveSettlingState) {
        if ("settled" !== conjureMoveSettlingState) {
          const intl = tmp(1114).intl;
          if ("channel" === missingSurface) {
            let Lm7IRC = tmp4(4499)["1cm4fj"];
          } else {
            Lm7IRC = tmp4(4499).Lm7IRC;
          }
          let str2 = stateFromStores;
          if (stateFromStores == null) {
            str2 = "";
          }
          const obj2 = { message: null, onDismiss: null };
          const obj3 = { server: str2 };
          obj2.message = intl.format(Lm7IRC, obj3);
          obj2.onDismiss = function onDismiss() {
            return closure_2(closure_0);
          };
          tmp10 = obj2;
        } else {
          let adds;
          if (tmp5 != null) {
            adds = tmp5.adds;
          }
          tmp10 = null;
        }
      }
    }
  }
  return tmp10;
}
