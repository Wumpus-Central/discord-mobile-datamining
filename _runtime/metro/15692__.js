// _runtime/metro/15692__.js
import _mod15689 from "15689__.js";

export default (arg0, arg1) => {
  const tmp = new _mod15689(arg0, arg1);
  return new _mod15689(arg0, arg1).set.map((arr) => {
    const mapped = arr.map((value) => value.value);
    const str = mapped.join(" ");
    return mapped.join(" ").trim().split(" ");
  });
};
