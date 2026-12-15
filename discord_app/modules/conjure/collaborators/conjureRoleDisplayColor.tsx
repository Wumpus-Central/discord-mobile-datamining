// discord_app/modules/conjure/collaborators/conjureRoleDisplayColor.tsx
import _modDef671 from "../../../../_runtime/metro/00671__.js";
import size from "../../../../_runtime/metro/00002__.js";

let result = size.fileFinishedImporting("modules/conjure/collaborators/conjureRoleDisplayColor.tsx");

export const ROLE_ICON_BACKGROUND_ALPHA = 0.16;
export const ROLE_ICON_MIN_CONTRAST = 3;
export function getRoleIconCircleColor(accessibleForegroundColor, alphaResult) {
  return _modDef671.mix(alphaResult, accessibleForegroundColor, 0.16, "rgb");
}
export function getConjureRoleDisplayColor(ok, ok) {
  let tmp19;
  let num = stateFromStores;
  if (stateFromStores === undefined) {
    num = 1;
  }
  if (obj.valid(ok)) {
    if (tmpResult.valid(ok)) {
      const alphaResult = tmp(671)(ok).alpha(1);
      const obj3 = tmp(671)(ok);
      const alphaResult1 = tmp(671)(ok).alpha(1);
      let result = alphaResult1;
      if (num < 1) {
        result = alphaResult1.set("hsl.s", alphaResult1.get("hsl.s") * num);
      }
      const obj5 = tmp(671)(ok);
      const tmpResult1Result = tmp(671)(result.hex());
      importDefault = tmpResult1Result;
      const tmpResult4 = tmp(671);
      const tmpResult3 = tmp(671);
      dependencyMap = tmpResult4.mix(alphaResult, tmpResult1Result, 0.16, "rgb").rgb(false);
      items = [-1, 1];
      if (
        items.every((item) => {
          closure_0 = item;
          const tmpResult = _modDef671(
            closure_1.map((item) => Math.min(255, Math.max(0, Math.round(item + closure_0)))),
          );
          return _modDef671.contrast(closure_0, tmpResult) >= 3;
        })
      ) {
        return result.hex();
      } else {
        value = result.get("hsl.l");
        let num6 = 0;
        if (alphaResult.luminance() <= 0.5) {
          num6 = 1;
        }
        let num9 = 0;
        do {
          let result1 = (value + num6) / 2;
          let result2 = result.set("hsl.l", result1);
          closure_129_0 = undefined;
          closure_129_1 = undefined;
          let tmp13 = _modDef671;
          let tmp13Result = tmp13(result2.hex());
          closure_129_0 = tmp13Result;
          let obj11 = _modDef671;
          let str5 = "rgb";
          let mixResult1 = obj11.mix(alphaResult, tmp13Result, 0.16, "rgb");
          closure_129_1 = mixResult1.rgb(false);
          let items1 = [-1, 1];
          tmp19 = num6;
          let tmp21 = result1;
          if (
            items1.every((item) => {
              closure_0 = item;
              const tmpResult = _modDef671(
                closure_1.map((item) => Math.min(255, Math.max(0, Math.round(item + closure_0)))),
              );
              return _modDef671.contrast(closure_0, tmpResult) >= 3;
            })
          ) {
            tmp19 = result1;
            tmp21 = value;
          }
          num9 = num9 + 1;
          value = tmp21;
          num6 = tmp19;
        } while (num9 < 20);
        const result3 = result.set("hsl.l", tmp19);
        return result3.hex();
      }
      const mixResult = tmpResult4.mix(alphaResult, tmpResult1Result, 0.16, "rgb");
    }
    tmpResult = tmp(671);
  }
  return null;
}
