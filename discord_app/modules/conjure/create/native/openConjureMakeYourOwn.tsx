// === Module 12878: openConjureMakeYourOwn ===

// Module 12878 (openConjureMakeYourOwn)
import openConjureProject from "openConjureProject" /* 11268 */;
import openConjureHomeScreenDefault from "openConjureHomeScreen" /* 11269 */;
import conjureMakeYourOwnServerIdDefault from "conjureMakeYourOwnServerId" /* 12879 */;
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