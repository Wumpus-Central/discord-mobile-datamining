// _runtime/metro/16587__.js
import module_16588_mod from "16588__.js";

const call = prototype.call;
let module_16588 = module_16588_mod;
if (module_16588) {
  const bind = prototype.bind;
  module_16588 = bind.bind(call, call);
}
if (!module_16588) {
  module_16588 = (arg0) => {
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

export default module_16588;
