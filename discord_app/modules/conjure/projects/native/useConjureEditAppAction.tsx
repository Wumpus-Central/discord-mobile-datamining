// discord_app/modules/conjure/projects/native/useConjureEditAppAction.tsx
import util from "../../../../intl/index.native.tsx";
import _modDef4499 from "../../intl/ConjureUntranslated.messages.js";
import openConjureHomeScreenDefault from "../../home/native/openConjureHomeScreen.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/projects/native/useConjureEditAppAction.tsx");

export default function useConjureEditAppAction(entryPoint) {
  entryPoint = entryPoint.entryPoint;
  const onBeforeOpen = entryPoint.onBeforeOpen;
  let flag = entryPoint.shouldFetch;
  if (flag === undefined) {
    flag = true;
  }
  let onEdit;
  const merged = Object.assign(entryPoint, Object.assign({ entryPoint: 0, onBeforeOpen: 0, shouldFetch: 0 }));
  let obj = {};
  const merged1 = Object.assign(merged);
  obj.shouldFetch = flag;
  const tmp2Result = onBeforeOpen(14241)(obj);
  dependencyMap = tmp2Result;
  items = [entryPoint, onBeforeOpen, tmp2Result];
  onEdit = onEdit.useCallback(() => {
    if (null != closure_2) {
      if (onBeforeOpen != null) {
        tmp2();
      }
      const obj = { entryPoint };
      openConjureHomeScreenDefault(tmp.id, obj);
    }
  }, items);
  const items1 = [tmp2Result, onEdit];
  return onEdit.useMemo(() => {
    let tmp2 = null;
    if (null != closure_2) {
      const obj = { project: tmp, label: null, onEdit: null };
      const intl = util.intl;
      obj.label = intl.string(_modDef4499.jMMrDM);
      obj.onEdit = onEdit;
      tmp2 = obj;
    }
    return tmp2;
  }, items1);
}
