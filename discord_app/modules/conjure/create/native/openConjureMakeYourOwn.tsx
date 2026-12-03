// === Module 12122: openConjureMakeYourOwn ===

// Module 12122 (openConjureMakeYourOwn)
import openConjureHomeScreenDefault from "openConjureHomeScreen" /* 10607 */;
import conjureMakeYourOwnServerIdDefault from "conjureMakeYourOwnServerId" /* 12123 */;
import openConjureProject from "openConjureProject" /* 12124 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/create/native/openConjureMakeYourOwn.tsx");

export default function openConjureMakeYourOwn(arg0) {
  const tmp3 = conjureMakeYourOwnServerIdDefault(arg0);
  if (null != tmp3) {
    openConjureProject.openConjureProject(tmp3);
  } else {
    openConjureHomeScreenDefault();
  }
};