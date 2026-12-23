// === Module 12868: openConjureMakeYourOwn ===

// Module 12868 (openConjureMakeYourOwn)
import openConjureProject from "openConjureProject" /* 11263 */;
import openConjureHomeScreenDefault from "openConjureHomeScreen" /* 11264 */;
import conjureMakeYourOwnServerIdDefault from "conjureMakeYourOwnServerId" /* 12869 */;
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