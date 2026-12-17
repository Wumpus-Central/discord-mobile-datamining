// _runtime/metro/16403__.js
import _mod16404 from "16404__.js";

export default !_mod16404(
  () =>
    7 !==
    Object.defineProperty({}, 1, {
      get() {
        return 7;
      },
    })[1],
);
