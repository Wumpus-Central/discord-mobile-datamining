// discord_app/modules/conjure/share/useConjureSharedProjectFrame.tsx
import utils_FunctionUtils from "../../../../discord_common/js/shared/utils/FunctionUtils.tsx";
import useChannelName from "../../channel/useChannelName.tsx";
import openFrameDefault from "../../frames/openFrame.tsx";
import getSharedFrameDestinationDefault from "getSharedFrameDestination.tsx";
import ChannelStore from "../../../stores/ChannelStore.tsx";
import GuildStore from "../../../stores/GuildStore.tsx";
import PermissionStore from "../../../stores/PermissionStore.tsx";
import RelationshipStore from "../../../stores/RelationshipStore.tsx";
import UserStore from "../../../stores/UserStore.tsx";
import ConjurePublishStatusStore from "../publish/ConjurePublishStatusStore.tsx";

const require = globalThis.__r;

require = fn;
function areDestinationsEqual(guildId, guildId2) {
  guildId = undefined;
  if (guildId != null) {
    guildId = guildId.guildId;
  }
  let guildId1;
  if (guildId2 != null) {
    guildId1 = guildId2.guildId;
  }
  let tmp3 = guildId === guildId1;
  if (tmp3) {
    let channelId;
    if (guildId != null) {
      channelId = guildId.channelId;
    }
    let channelId1;
    if (guildId2 != null) {
      channelId1 = guildId2.channelId;
    }
    tmp3 = channelId === channelId1;
  }
  return tmp3;
}
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/share/useConjureSharedProjectFrame.tsx");

export default function useConjureSharedProjectFrame(arg0, arg1, guildId) {
  _require = arg1;
  closure_129_0 = arg0;
  closure_129_1 = arg1;
  guildId = guildId.guildId;
  closure_129_2 = guildId;
  let channelId = guildId.channelId;
  closure_129_3 = channelId;
  items = [ConjurePublishStatusStore, GuildStore, ChannelStore, PermissionStore];
  const items1 = [arg0, arg1, guildId, channelId];
  const stateFromStores = require("initialize").useStateFromStores(
    items,
    () => getSharedFrameDestinationDefault(closure_0, closure_1, { guildId, channelId }),
    items1,
    areDestinationsEqual,
  );
  if (null == stateFromStores) {
    return null;
  } else {
    ({ channelId: dependencyMap, guildId: ChannelStore } = stateFromStores);
    return () => {
      const obj = { applicationId: id.id, channel: null, launch: null };
      let tmp4 = null;
      if (null != dependencyMap) {
        const obj2 = { guildId: guildId2, channelId: tmp3 };
        tmp4 = obj2;
      }
      obj.channel = tmp4;
      const channelId = guildId.channelId;
      obj.launch = { entry: "share", sourceChannelId: channelId, sourceGuildId: guildId.guildId };
      const tmp2 = openFrameDefault;
      utils_FunctionUtils.ignoreErrors(tmp2(obj).launched);
    };
  }
  let obj = require("initialize");
}
export const getSharedFrameDestination = getSharedFrameDestinationDefault;
export function openConjureSharedProjectFrame(arg0, id, channelId) {
  const tmp3 = getSharedFrameDestinationDefault(arg0, id, channelId);
  if (null == tmp3) {
    return false;
  } else {
    ({ channelId: channelId2, guildId } = tmp3);
    const obj2 = { applicationId: id.id, channel: null, launch: null };
    let tmp4 = null;
    if (null != channelId2) {
      const obj = { guildId, channelId: channelId2 };
      tmp4 = obj;
    }
    obj2.channel = tmp4;
    channelId = channelId.channelId;
    const obj4 = { entry: "share", sourceChannelId: channelId, sourceGuildId: channelId.guildId };
    obj2.launch = obj4;
    const tmpResult = openFrameDefault;
    utils_FunctionUtils.ignoreErrors(tmpResult(obj2).launched);
    return true;
  }
}
export function useSharedFrameDestination(project, application, guildId) {
  _require = project;
  closure_1 = application;
  guildId = guildId.guildId;
  const channelId = guildId.channelId;
  items = [ConjurePublishStatusStore, GuildStore, channelId, PermissionStore];
  const items1 = [project, application, guildId, channelId];
  return require("initialize").useStateFromStores(
    items,
    () => getSharedFrameDestinationDefault(closure_0, closure_1, { guildId, channelId }),
    items1,
    areDestinationsEqual,
  );
}
export function useSharedFrameDestinationLabel(project, application, guildId) {
  _require = project;
  importDefault = application;
  guildId = guildId.guildId;
  const channelId = guildId.channelId;
  items = [ConjurePublishStatusStore, GuildStore, channelId, PermissionStore];
  const items1 = [project, application, guildId, channelId];
  const stateFromStores = require("initialize").useStateFromStores(
    items,
    () => getSharedFrameDestinationDefault(closure_0, closure_1, { guildId, channelId }),
    items1,
    areDestinationsEqual,
  );
  let channelId1;
  if (stateFromStores != null) {
    channelId1 = stateFromStores.channelId;
  }
  if (channelId1 == null) {
    channelId1 = null;
  }
  closure_129_0 = channelId1;
  let obj = require("initialize");
  const tmp3 = channelId;
  const items2 = [tmp3, UserStore, RelationshipStore];
  const items3 = [channelId1];
  const str = require("initialize").useStateFromStores(
    items2,
    () => {
      if (null == closure_0) {
        return null;
      } else {
        const channel = ChannelStore.getChannel(tmp);
        let channelName = null;
        if (null != channel) {
          channelName = useChannelName.computeChannelName(channel, UserStore, RelationshipStore);
        }
        return channelName;
      }
    },
    items3,
  );
  if (null == stateFromStores) {
    return null;
  } else {
    if (null != stateFromStores.channelId) {
      if (null != str) {
        if ("" !== str.trim()) {
          let combined = str;
          if (str.length > 20) {
            const _HermesInternal = HermesInternal;
            combined = "" + str.slice(0, 19) + "\u2026";
          }
          const intl2 = tmp(tmp2[11]).intl;
          const obj2 = { channel: combined };
          return intl2.formatToPlainString(require("../intl/ConjureUntranslated.messages.js").nGJWhR, obj2);
        }
      }
    }
    let stringResult = null;
    if (null == stateFromStores.channelId) {
      const intl = tmp(tmp2[11]).intl;
      stringResult = intl.string(require("../intl/ConjureUntranslated.messages.js")["M+VBRg"]);
    }
    return stringResult;
  }
  const tmpResult = require("initialize");
}
