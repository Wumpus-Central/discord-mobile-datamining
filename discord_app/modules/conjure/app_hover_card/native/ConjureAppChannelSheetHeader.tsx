// discord_app/modules/conjure/app_hover_card/native/ConjureAppChannelSheetHeader.tsx
import conjureSharedProjectSurfaces from "../../share/conjureSharedProjectSurfaces.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";
import ConjureProjectStore from "../../projects/ConjureProjectStore.tsx";

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/app_hover_card/native/ConjureAppChannelSheetHeader.tsx");

export default function ConjureAppChannelSheetHeader(arg0) {
  ({ application, creator, guildId, onClose } = arg0);
  const conjureProjectId = application.conjureProjectId;
  ({ coverURL, onCoverError, remixProject, editProject } = arg0);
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
  const obj2 = { application, coverURL, onCoverError, onClose, types: memo, actions: null, footer: null };
  const obj = conjureProjectId(504);
  const tmp5 = stateFromStores;
  obj2.actions = jsx(stateFromStores(13702), { remixProject, editProject, guildId, onClose });
  let tmp4Result = null;
  if (null != creator) {
    const obj3 = { creator, guildId, onClose };
    tmp4Result = jsx(tmp5(13721), { creator, guildId, onClose });
  }
  obj2.footer = tmp4Result;
  return jsx(stateFromStores(13697), {
    application,
    coverURL,
    onCoverError,
    onClose,
    types: memo,
    actions: null,
    footer: null,
  });
}
