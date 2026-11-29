// _runtime/metro/15743__.js
import _mod15744 from "15744__.js";

export default !_mod15744(
  () =>
    7 !==
    Object.defineProperty({}, 1, {
      get() {
        return 7;
      },
    })[1],
);
