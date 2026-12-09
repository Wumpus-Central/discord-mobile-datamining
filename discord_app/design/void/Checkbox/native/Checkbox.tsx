// discord_app/design/void/Checkbox/native/Checkbox.tsx
import FastImageDefault from "../../../../components_native/common/FastImage.tsx";
import _modDef16022 from "../../../../../_runtime/metro/16022__.js";
import _modDef16023 from "../../../../../_runtime/metro/16023__.js";
import noop from "../../../../../_runtime/metro/00019__.js";

const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("design/void/Checkbox/native/Checkbox.tsx");

export default function Checkbox(arg0) {
  ({ style, selected } = arg0);
  const obj = { style, source: null };
  if (selected) {
    obj.source = _modDef16022;
    let tmp5 = obj;
  } else {
    obj.source = _modDef16023;
    tmp5 = obj;
  }
  return jsx(FastImageDefault, tmp5);
}
