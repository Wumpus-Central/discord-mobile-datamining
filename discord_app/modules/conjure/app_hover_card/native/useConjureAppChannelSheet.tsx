// discord_app/modules/conjure/app_hover_card/native/useConjureAppChannelSheet.tsx
import ConjureAppChannelSheetHeaderDefault from "ConjureAppChannelSheetHeader.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

const require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/app_hover_card/native/useConjureAppChannelSheet.tsx");

export default function useConjureAppChannelSheet(guild_id, arg1) {
  guild_id = guild_id.guild_id;
  if (guild_id == null) {
    guild_id = null;
  }
  let tmp3 = null;
  if (arg1) {
    tmp3 = guild_id;
  }
  let appChannelApplication = guild_id(creator[2]).useAppChannelApplication(tmp3);
  let tmp5 = null;
  if (arg1) {
    let conjureProjectId;
    if (appChannelApplication != null) {
      conjureProjectId = appChannelApplication.conjureProjectId;
    }
    tmp5 = null;
    if (null != conjureProjectId) {
      tmp5 = appChannelApplication;
    }
  }
  appChannelApplication = tmp5;
  const tmp7 = appChannelApplication(creator[3])(tmp5, guild_id, null != tmp5);
  creator = tmp7.creator;
  const remixProject = tmp7.remixProject;
  items = [tmp5, creator, guild_id, remixProject];
  return remixProject.useMemo(() => {
    let tmp2 = null;
    if (null != appChannelApplication) {
      const obj = { application: appChannelApplication, creator, guildId: guild_id };
      tmp2 = jsx(ConjureAppChannelSheetHeaderDefault, {
        application: appChannelApplication,
        creator,
        guildId: guild_id,
      });
    }
    const obj2 = { header: tmp2, remixProject: null };
    let tmp8 = null;
    if (null != appChannelApplication) {
      tmp8 = remixProject;
    }
    obj2.remixProject = tmp8;
    return obj2;
  }, items);
}
