// discord_app/modules/conjure/create/native/openConjureMakeYourOwn.tsx
import openConjureHomeScreenDefault from "../../home/native/openConjureHomeScreen.tsx";
import conjureMakeYourOwnServerIdDefault from "../conjureMakeYourOwnServerId.tsx";
import openConjureProject from "../../projects/openConjureProject.tsx";
import size from "../../../../../_runtime/metro/00002__.js";

const result = size.fileFinishedImporting("modules/conjure/create/native/openConjureMakeYourOwn.tsx");

export default function openConjureMakeYourOwn(arg0) {
  const tmp3 = conjureMakeYourOwnServerIdDefault(arg0);
  if (null != tmp3) {
    openConjureProject.openConjureProject(tmp3, undefined, { navigationReplace: false });
  } else {
    openConjureHomeScreenDefault();
  }
}
