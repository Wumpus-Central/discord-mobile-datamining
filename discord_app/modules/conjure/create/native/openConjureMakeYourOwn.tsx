// === Module 12753: openConjureMakeYourOwn ===

// Module 12753 (openConjureMakeYourOwn)
import openConjureProject from "openConjureProject" /* 11149 */;
import openConjureHomeScreenDefault from "openConjureHomeScreen" /* 11150 */;
import conjureMakeYourOwnServerIdDefault from "conjureMakeYourOwnServerId" /* 12754 */;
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