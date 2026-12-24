// === Module 11328: ConjureProgressSteps ===

// Module 11328 (ConjureProgressSteps)
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/shared/ConjureProgressSteps.tsx");

export function buildConjureProgressSteps(labels, step, stringResult, arg3) {
  closure_1 = step;
  const detail = stringResult;
  closure_3 = arg3;
  items = ["step-0", "step-1", "step-2"];
  return items.map((id, index) => {
    let str = "failed";
    if (!tmp) {
      let str2 = "done";
      if (index >= closure_1) {
        let str3 = "pending";
        if (index === tmp2) {
          str3 = "active";
        }
        str2 = str3;
      }
      str = str2;
    }
    const obj = { id, label: labels[index], detail, status: str };
    return obj;
  });
}