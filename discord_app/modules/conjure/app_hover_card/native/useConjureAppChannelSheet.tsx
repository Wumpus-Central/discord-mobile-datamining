// discord_app/modules/conjure/app_hover_card/native/useConjureAppChannelSheet.tsx
import ConjureAppChannelSheetHeaderDefault from "ConjureAppChannelSheetHeader.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;

const require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/app_hover_card/native/useConjureAppChannelSheet.tsx");

export default function useConjureAppChannelSheet(guild_id, arg1, onClose) {
  _require = onClose;
  guild_id = guild_id.guild_id;
  if (guild_id == null) {
    guild_id = null;
  }
  let tmp3 = null;
  if (arg1) {
    tmp3 = guild_id;
  }
  appChannelApplication = require("useAppChannelApplication").useAppChannelApplication(tmp3);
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
  const tmp8 = guild_id(appChannelApplication[3])(tmp5, guild_id, null != tmp5);
  const creator = tmp8.creator;
  const originalCreator = tmp8.originalCreator;
  const remixProject = tmp8.remixProject;
  const editProject = tmp8.editProject;
  const tmp9 = guild_id(appChannelApplication[4])(remixProject, editProject, undefined);
  const ownerProject = tmp9.ownerProject;
  let tmp10 = null != tmp5;
  if (tmp10) {
    tmp10 = null != ownerProject;
  }
  const hasEditButton = tmp10;
  const hasCopyButton = tmp11;
  const tmp12 = guild_id(appChannelApplication[5])(tmp5);
  const coverURL = tmp12.coverURL;
  const onCoverError = tmp12.onCoverError;
  items = [
    tmp5,
    coverURL,
    onCoverError,
    creator,
    originalCreator,
    guild_id,
    remixProject,
    editProject,
    onClose,
    null != tmp5 && null == ownerProject && null != tmp9.copyProject,
    tmp10,
  ];
  return creator.useMemo(() => {
    let tmp2 = null;
    if (null != appChannelApplication) {
      const obj = {
        application: appChannelApplication,
        coverURL,
        onCoverError,
        creator,
        originalCreator,
        remixProject,
        editProject,
        guildId: guild_id,
        onClose,
      };
      tmp2 = jsx(ConjureAppChannelSheetHeaderDefault, {
        application: appChannelApplication,
        coverURL,
        onCoverError,
        creator,
        originalCreator,
        remixProject,
        editProject,
        guildId: guild_id,
        onClose,
      });
    }
    const obj2 = { header: tmp2, remixProject: null, hasCopyButton: null, hasEditButton: null, hasCover: null };
    let tmp14 = null;
    if (null != appChannelApplication) {
      tmp14 = remixProject;
    }
    obj2.remixProject = tmp14;
    obj2.hasCopyButton = hasCopyButton;
    obj2.hasEditButton = hasEditButton;
    obj2.hasCover = null != coverURL;
    return obj2;
  }, items);
}
