// discord_app/modules/conjure/app_channel/useConjureChannelProject.tsx
import useEditableConjureProject from "../projects/useEditableConjureProject.tsx";
import GuildMemberStore from "../../../stores/GuildMemberStore.tsx";
import GuildStore from "../../../stores/GuildStore.tsx";
import PermissionStore from "../../../stores/PermissionStore.tsx";
import UserStore from "../../../stores/UserStore.tsx";
import ConjureProjectStore from "../projects/ConjureProjectStore.tsx";

require = fn;
const isProjectOwner = fn(5552).isProjectOwner;
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/app_channel/useConjureChannelProject.tsx");

export default function useConjureChannelProject(guild_id) {
  const dMAppChannelApplicationId = require("conjureDMAppChannel").useDMAppChannelApplicationId(guild_id);
  const obj = require("conjureDMAppChannel");
  let conjureChannelAppIdResult = require("ConjureUtils").conjureChannelAppId(guild_id);
  if (conjureChannelAppIdResult == null) {
    conjureChannelAppIdResult = dMAppChannelApplicationId;
  }
  require = conjureChannelAppIdResult;
  guild_id = undefined;
  if (guild_id != null) {
    guild_id = guild_id.guild_id;
  }
  if (guild_id == null) {
    guild_id = null;
  }
  const obj2 = require("ConjureUtils");
  items = [
    ConjureProjectStore,
    GuildStore,
    GuildMemberStore,
    PermissionStore,
    UserStore,
    require("ApexExperiment").ApexExperimentStore,
  ];
  const items1 = [conjureChannelAppIdResult, guild_id];
  return require("initialize").useStateFromStores(
    items,
    () => {
      if (null == conjureChannelAppIdResult) {
        return null;
      } else {
        const result = ConjureProjectStore.findProjectByApplicationId(tmp);
        if (null != result) {
          if (!isProjectOwner(result)) {
            let tmp6 = null;
            if (result.guild_id === guild_id) {
              useEditableConjureProject;
              tmp6 = null;
            }
          }
          return tmp6;
        }
        tmp6 = result;
      }
    },
    items1,
  );
}
