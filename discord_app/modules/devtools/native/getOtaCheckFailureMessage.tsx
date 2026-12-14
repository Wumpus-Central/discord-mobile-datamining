// discord_app/modules/devtools/native/getOtaCheckFailureMessage.tsx
import util from "../../../intl/index.native.tsx";
import size from "../../../../_runtime/metro/00002__.js";

const result = size.fileFinishedImporting("modules/devtools/native/getOtaCheckFailureMessage.tsx");

export default function getOtaCheckFailureMessage(arr) {
  const found = arr.find((type) => {
    let tmp = "OtaCheckAttempt" === type.type;
    if (tmp) {
      tmp = "failure" === type.result;
    }
    return tmp;
  });
  if (null == found) {
    return null;
  } else {
    const found1 = arr.filter((type) => "OtaAssetDownloadAttempt" === type.type);
    const found2 = found1.filter((url) => {
      url = url.url;
      let tmp = "failure" === url.result;
      if (tmp) {
        tmp = !found1.some((item) => {
          let tmp = "success" === item.result;
          if (tmp) {
            tmp = item.url === url;
          }
          return tmp;
        });
      }
      return tmp;
    });
    if (
      found2.some((statusCode) => {
        statusCode = statusCode.statusCode;
        let tmp = statusCode >= 500;
        if (tmp) {
          tmp = statusCode < 600;
        }
        return tmp;
      })
    ) {
      const intl4 = util.intl;
      return intl4.string(util.t.Bm7DFg);
    } else {
      items = [found];
      HermesBuiltin.arraySpread(found2, 1);
      const found3 = items.find((error) => {
        let tmp = null != error.error;
        if (tmp) {
          tmp = "" !== error.error;
        }
        return tmp;
      });
      let str;
      if (found3 != null) {
        str = found3.error;
      }
      if (str == null) {
        str = "";
      }
      if (str.includes("SocketTimeoutException")) {
        const intl3 = util.intl;
        str = intl3.string(util.t.kEzA9E);
      } else {
        if (obj.test(str)) {
          const intl2 = util.intl;
          str = intl2.string(util.t.tumMRx);
        } else if ("" === str) {
          const intl = util.intl;
          str = intl.string(util.t.VQeOps);
        }
        obj = /SSL\w*Exception|CertPathValidatorException|CertificateException/;
      }
      return str;
    }
  }
}
