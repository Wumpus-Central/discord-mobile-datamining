// discord_app/modules/game_organizations/useGameOrganizationRoleSource.tsx
import noop from "../../../_runtime/metro/00019__.js";
import ApplicationStore from "../applications/ApplicationStore.tsx";

const require = fn;
const size = fn(2);
let result = size.fileFinishedImporting("modules/game_organizations/useGameOrganizationRoleSource.tsx");

export default function useGameOrganizationRoleSource(arg0, tags) {
  tags = tags.tags;
  let prop;
  if (tags != null) {
    prop = tags.game_organization_application_id;
  }
  let tmp4 = null;
  if (null != prop) {
    tmp4 = arg0;
  }
  const data = prop(gameOrganizationGameName[2]).useLinkedGameOrganization(tmp4).data;
  let obj = prop(gameOrganizationGameName[2]);
  items = [ApplicationStore];
  const stateFromStores = prop(gameOrganizationGameName[3]).useStateFromStores(items, () =>
    ApplicationStore.getApplication(prop),
  );
  const tmp2Result = prop(gameOrganizationGameName[3]);
  displayNoun = displayNoun(tmp3[5])(prop).displayNoun;
  let result = null != data;
  if (result) {
    result = tmp2(tmp3[6]).isRoleFromGameOrganization(tags, data);
    const tmp2Result3 = tmp2(tmp3[6]);
  }
  gameOrganizationGameName = null;
  if (result) {
    gameOrganizationGameName = null;
    if (null != stateFromStores) {
      gameOrganizationGameName = tmp2(tmp3[7]).getGameOrganizationGameName(stateFromStores, tmp6);
      const tmp2Result4 = tmp2(tmp3[7]);
    }
  }
  let name = null;
  if (result) {
    name = data.name;
  }
  const items1 = [gameOrganizationGameName, name, displayNoun];
  return name.useMemo(() => {
    let tmp2 = null;
    if (null != gameOrganizationGameName) {
      tmp2 = null;
      if (null != name) {
        const obj = { gameName: tmp, gameOrganizationName: tmp3, displayNoun };
        tmp2 = obj;
      }
    }
    return tmp2;
  }, items1);
}
