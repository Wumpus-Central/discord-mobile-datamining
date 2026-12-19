// === Module 12707: openConjureMakeYourOwn ===

// Module 12707 (openConjureMakeYourOwn)
import openConjureProject from "openConjureProject" /* 11106 */;
import openConjureHomeScreenDefault from "openConjureHomeScreen" /* 11107 */;
import conjureMakeYourOwnServerIdDefault from "conjureMakeYourOwnServerId" /* 12708 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/create/native/openConjureMakeYourOwn.tsx");

export default function openConjureMakeYourOwn(arg0) {
  const tmp3 = conjureMakeYourOwnServerIdDefault(arg0);
  if (null != tmp3) {
    openConjureProject.openConjureProject(tmp3, undefined, { navigationReplace: false });
  } else {
    openConjureHomeScreenDefault();
  }
};