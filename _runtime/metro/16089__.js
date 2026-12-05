// _runtime/metro/16089__.js
import module_16090_mod from "16090__.js";

const call = prototype.call;
let module_16090 = module_16090_mod;
if (module_16090) {
  const bind = prototype.bind;
  module_16090 = bind.bind(call, call);
}
if (!module_16090) {
  module_16090 = (arg0) => {
    closure_0 = arg0;
    return () => {
      const apply = call.apply;
      if (typeof apply === "unknown") {
        let applyArgumentsResult = HermesBuiltin.applyArguments(closure_0);
      } else {
        applyArgumentsResult = apply(closure_0, arguments);
      }
      return applyArgumentsResult;
    };
  };
}

export default module_16090;
