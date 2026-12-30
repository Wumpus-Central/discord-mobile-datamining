// === Module 12972: openConjureMakeYourOwn ===

// Module 12972 (openConjureMakeYourOwn)
import openConjureHomeScreenDefault from "openConjureHomeScreen" /* 11043 */;
import openConjureProject from "openConjureProject" /* 11287 */;
import conjureMakeYourOwnServerIdDefault from "conjureMakeYourOwnServerId" /* 12973 */;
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