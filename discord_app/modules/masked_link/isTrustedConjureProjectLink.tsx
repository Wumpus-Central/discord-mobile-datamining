// === Module 15167: isTrustedConjureProjectLink ===

// Module 15167 (isTrustedConjureProjectLink)
import conjureProjectLink from "conjureProjectLink" /* 5884 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/masked_link/isTrustedConjureProjectLink.tsx");

export default function isTrustedConjureProjectLink(arg0) {
  try {
    const _URL = URL;
    const uRL = new URL(arg0);
    const user = uRL;
    let tmp7 = "https:" === user.protocol;
    if (tmp7) {
      tmp7 = "conjure.city" === user.host;
    }
    if (tmp7) {
      tmp7 = "" === user.username;
    }
    if (tmp7) {
      tmp7 = "" === user.password;
    }
    if (tmp7) {
      tmp7 = null != conjureProjectLink.parseConjureProjectLink(uRL);
    }
    return tmp7;
  } catch (err) {
    return false;
  }
};