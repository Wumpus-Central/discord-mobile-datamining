// === Module 12598: openConjureMakeYourOwn ===

// Module 12598 (openConjureMakeYourOwn)
import openConjureHomeScreenDefault from "openConjureHomeScreen" /* 10953 */;
import conjureMakeYourOwnServerIdDefault from "conjureMakeYourOwnServerId" /* 12599 */;
import openConjureProject from "openConjureProject" /* 12600 */;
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