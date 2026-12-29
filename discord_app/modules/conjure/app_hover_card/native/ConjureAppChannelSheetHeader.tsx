// discord_app/modules/conjure/app_hover_card/native/ConjureAppChannelSheetHeader.tsx
import conjureSharedProjectSurfaces from "../../share/conjureSharedProjectSurfaces.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";
import ConjureProjectStore from "../../projects/ConjureProjectStore.tsx";

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/app_hover_card/native/ConjureAppChannelSheetHeader.tsx");

export default function ConjureAppChannelSheetHeader(arg0) {
  ({ application, creator, originalCreator } = arg0);
  ({ coverURL, onCoverError } = arg0);
  if (originalCreator === undefined) {
    originalCreator = null;
  }
  ({ guildId, onClose } = arg0);
  const conjureProjectId = application.conjureProjectId;
  ({ remixProject, editProject } = arg0);
  items = [ConjureProjectStore];
  const items1 = [conjureProjectId];
  const stateFromStores = conjureProjectId(504).useStateFromStores(
    items,
    () => {
      let tmp2;
      if (null != conjureProjectId) {
        const project = ConjureProjectStore.getProject(tmp);
        let supported_surfaces;
        if (project != null) {
          supported_surfaces = project.supported_surfaces;
        }
        tmp2 = supported_surfaces;
      }
      return tmp2;
    },
    items1,
  );
  const items2 = [stateFromStores];
  const memo = noop.useMemo(() => {
    items = stateFromStores;
    if (stateFromStores == null) {
      items = [];
    }
    return conjureSharedProjectSurfaces.conjureSharedProjectTypes(items);
  }, items2);
  const obj2 = {
    application,
    coverURL,
    onCoverError,
    onClose,
    types: memo,
    originalCreator: null,
    actions: null,
    footer: null,
  };
  let tmp5Result = null;
  const obj = conjureProjectId(504);
  const tmp = conjureProjectId;
  if (null != originalCreator) {
    const obj3 = { originalCreator, guildId, onClose };
    tmp5Result = jsx(tmp(12937).ConjureAppOriginalCreator, { originalCreator, guildId, onClose });
  }
  obj2.originalCreator = tmp5Result;
  obj2.actions = jsx(stateFromStores(12938), { remixProject, editProject, guildId, onClose });
  let tmp5Result2 = null;
  if (null != creator) {
    const obj4 = { creator, isCopy: null != originalCreator, guildId, onClose };
    tmp5Result2 = jsx(tmp6(12937), { creator, isCopy: null != originalCreator, guildId, onClose });
  }
  obj2.footer = tmp5Result2;
  return jsx(stateFromStores(12916), {
    application,
    coverURL,
    onCoverError,
    onClose,
    types: memo,
    originalCreator: null,
    actions: null,
    footer: null,
  });
}
