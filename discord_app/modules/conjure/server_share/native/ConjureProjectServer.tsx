// discord_app/modules/conjure/server_share/native/ConjureProjectServer.tsx
import openConjureUnpublishUserAppAlertDefault from "../../projects/native/openConjureUnpublishUserAppAlert.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";
import GuildStore from "../../../../stores/GuildStore.tsx";
import ConjureProjectStore from "../../projects/ConjureProjectStore.tsx";

const require = fn;
const isProjectOwner = fn(5402).isProjectOwner;
const jsx = fn(21).jsx;
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/server_share/native/ConjureProjectServer.tsx");

export default function ConjureProjectServer(projectId) {
  projectId = projectId.projectId;
  items = [ConjureProjectStore];
  const items1 = [projectId];
  const stateFromStores = projectId(504).useStateFromStores(
    items,
    () => ConjureProjectStore.getProject(projectId),
    items1,
  );
  const obj = projectId(504);
  const result = projectId(5404).conjureServerProjectGuildId(stateFromStores);
  dependencyMap = result;
  const obj2 = projectId(5404);
  const items2 = [GuildStore];
  const items3 = [result];
  const stateFromStores1 = projectId(504).useStateFromStores(
    items2,
    () => {
      const guild = GuildStore.getGuild(c2);
      let name;
      if (guild != null) {
        name = guild.name;
      }
      return name;
    },
    items3,
  );
  let tmp9Result = null;
  if (null != stateFromStores) {
    tmp9Result = null;
    if (isProjectOwner(stateFromStores)) {
      tmp9Result = null;
      if ("guild" === stateFromStores.install_scope) {
        const obj4 = { title: null, description: null, hasIcons: false, children: null };
        const intl3 = tmp(1113).intl;
        obj4.title = intl3.string(stateFromStores(4370).n431L5);
        const intl4 = tmp(1113).intl;
        let stringResult = stateFromStores1;
        if (stateFromStores1 == null) {
          const intl = tmp(1113).intl;
          stringResult = intl.string(tmp10(4370)["6bhivN"]);
        }
        const obj5 = { server: stringResult };
        obj4.description = intl4.formatToPlainString(stateFromStores(4370)["KWBh/Q"], obj5);
        const obj6 = { label: null, variant: "danger", onPress: null };
        const intl2 = tmp(1113).intl;
        obj6.label = intl2.string(stateFromStores(4370).mS61Dm);
        obj6.onPress = function onPress() {
          return openConjureUnpublishUserAppAlertDefault(stateFromStores);
        };
        obj4.children = jsx(tmp(6824).TableRow, { label: null, variant: "danger", onPress: null });
        tmp9Result = jsx(tmp(6915).TableRowGroup, { title: null, description: null, hasIcons: false, children: null });
      }
    }
  }
  return tmp9Result;
}
