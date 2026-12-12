// _runtime/metro/16071__.js
import _mod16068 from "16068__.js";

export default (arg0, arg1) => {
  const tmp = new _mod16068(arg0, arg1);
  return new _mod16068(arg0, arg1).set.map((arr) => {
    const mapped = arr.map((value) => value.value);
    const str = mapped.join(" ");
    return mapped.join(" ").trim().split(" ");
  });
};
