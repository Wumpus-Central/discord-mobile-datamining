// _runtime/metro/16223__.js
import _mod16224 from "16224__.js";

export default !_mod16224(
  () =>
    7 !==
    Object.defineProperty({}, 1, {
      get() {
        return 7;
      },
    })[1],
);
