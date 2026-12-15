// discord_app/modules/conjure/collaborators/useConjureRoleIconColors.tsx
import _modDef671 from "../../../../_runtime/metro/00671__.js";
import conjureRoleDisplayColor2 from "conjureRoleDisplayColor.tsx";
import noop from "../../../../_runtime/metro/00019__.js";
import AccessibilityStore from "../../a11y/AccessibilityStore.tsx";

const require = globalThis.__r;

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/collaborators/useConjureRoleIconColors.tsx");

export default function useConjureRoleIconColors(arg0, arg1) {
  _require = arg0;
  closure_1 = arg1;
  items = [AccessibilityStore];
  stateFromStores = require("initialize").useStateFromStores(items, () => {
    let num = 1;
    if (AccessibilityStore.desaturateUserColors) {
      num = AccessibilityStore.saturation;
    }
    return num;
  });
  const items1 = [arg0, arg1, stateFromStores];
  return noop.useMemo(() => {
    let conjureRoleDisplayColor = null;
    if (null != closure_0) {
      conjureRoleDisplayColor = conjureRoleDisplayColor2.getConjureRoleDisplayColor(tmp, closure_1, stateFromStores);
    }
    let tmp7 = null;
    if (null != conjureRoleDisplayColor) {
      const obj2 = { icon: conjureRoleDisplayColor, circle: null };
      const obj3 = _modDef671(conjureRoleDisplayColor);
      obj2.circle = _modDef671(conjureRoleDisplayColor)
        .alpha(conjureRoleDisplayColor2.ROLE_ICON_BACKGROUND_ALPHA)
        .css();
      tmp7 = obj2;
      const alphaResult = _modDef671(conjureRoleDisplayColor).alpha(
        conjureRoleDisplayColor2.ROLE_ICON_BACKGROUND_ALPHA,
      );
    }
    return tmp7;
  }, items1);
}
