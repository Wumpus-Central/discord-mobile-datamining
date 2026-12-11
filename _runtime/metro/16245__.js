// _runtime/metro/16245__.js
import module_16246_mod from "16246__.js";

const call = prototype.call;
let module_16246 = module_16246_mod;
if (module_16246) {
  const bind = prototype.bind;
  module_16246 = bind.bind(call, call);
}
if (!module_16246) {
  module_16246 = (arg0) => {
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

export default module_16246;
