// _runtime/metro/15943__.js
import _mod15940 from "15940__.js";

export default (arg0, arg1) => {
  const tmp = new _mod15940(arg0, arg1);
  return new _mod15940(arg0, arg1).set.map((arr) => {
    const mapped = arr.map((value) => value.value);
    const str = mapped.join(" ");
    return mapped.join(" ").trim().split(" ");
  });
};
