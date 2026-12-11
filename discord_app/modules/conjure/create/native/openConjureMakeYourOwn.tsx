// === Module 12384: openConjureMakeYourOwn ===

// Module 12384 (openConjureMakeYourOwn)
import openConjureHomeScreenDefault from "openConjureHomeScreen" /* 10830 */;
import conjureMakeYourOwnServerIdDefault from "conjureMakeYourOwnServerId" /* 12385 */;
import openConjureProject from "openConjureProject" /* 12386 */;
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