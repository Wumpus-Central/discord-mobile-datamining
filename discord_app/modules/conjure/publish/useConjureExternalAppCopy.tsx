// discord_app/modules/conjure/publish/useConjureExternalAppCopy.tsx
import util from "../../../intl/index.native.tsx";
import _modDef4381 from "../intl/ConjureUntranslated.messages.js";
import noop from "../../../../_runtime/metro/00019__.js";
import ConjurePublishStatusStore from "ConjurePublishStatusStore.tsx";

const require = globalThis.__r;

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/publish/useConjureExternalAppCopy.tsx");

export default function useConjureExternalAppCopy(arg0) {
  _require = arg0;
  items = [externalAppBody];
  const items1 = [arg0];
  const stateFromStoresObject = require("initialize").useStateFromStoresObject(
    items,
    () => {
      let publishStatus = null;
      if (null != closure_0) {
        publishStatus = ConjurePublishStatusStore.getPublishStatus(tmp);
      }
      externalApp = undefined;
      if (publishStatus != null) {
        externalApp = publishStatus.externalApp;
      }
      if (externalApp == null) {
        externalApp = null;
      }
      const obj = { externalApp, externalAppDisabled: null, externalAppTitle: null, externalAppBody: null };
      externalAppDisabled = undefined;
      if (publishStatus != null) {
        externalAppDisabled = publishStatus.externalAppDisabled;
      }
      obj.externalAppDisabled = true === externalAppDisabled;
      externalAppTitle = undefined;
      if (publishStatus != null) {
        externalAppTitle = publishStatus.externalAppTitle;
      }
      if (externalAppTitle == null) {
        externalAppTitle = null;
      }
      obj.externalAppTitle = externalAppTitle;
      externalAppBody = undefined;
      if (publishStatus != null) {
        externalAppBody = publishStatus.externalAppBody;
      }
      if (externalAppBody == null) {
        externalAppBody = null;
      }
      obj.externalAppBody = externalAppBody;
      return obj;
    },
    items1,
  );
  let externalApp = stateFromStoresObject.externalApp;
  externalAppDisabled = stateFromStoresObject.externalAppDisabled;
  let externalAppTitle = stateFromStoresObject.externalAppTitle;
  externalAppBody = stateFromStoresObject.externalAppBody;
  const items2 = [externalApp, externalAppDisabled, externalAppTitle, externalAppBody];
  return externalAppTitle.useMemo(() => {
    let tmp2 = null;
    if (null != externalApp) {
      let stringResult = externalAppTitle;
      if (externalAppTitle == null) {
        const intl = util.intl;
        stringResult = intl.string(_modDef4381.sU2td9);
      }
      const obj = { title: stringResult, body: null, disabled: null };
      let formatResult = externalAppBody;
      if (externalAppBody == null) {
        const intl2 = util.intl;
        const obj2 = { app: tmp };
        formatResult = intl2.format(_modDef4381.BaALfi, obj2);
      }
      obj.body = formatResult;
      obj.disabled = externalAppDisabled;
      tmp2 = obj;
    }
    return tmp2;
  }, items2);
}
