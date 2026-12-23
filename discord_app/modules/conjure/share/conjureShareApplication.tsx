// === Module 12356: conjureShareApplication ===

// Module 12356 (conjureShareApplication)
import size from "module_2" /* 2 */;

let result = size.fileFinishedImporting("modules/conjure/share/conjureShareApplication.tsx");

export default function conjureShareApplication(name, name2) {
  let result = name;
  if (name2.name.length > 0) {
    const supported_surfaces = name2.supported_surfaces;
    let num;
    if (supported_surfaces != null) {
      num = supported_surfaces.length;
    }
    if (num == null) {
      num = 0;
    }
    result = name;
    if (0 === num) {
      result = name;
      if (name.name !== name2.name) {
        result = name.set("name", name2.name);
      }
    }
  }
  return result;
};