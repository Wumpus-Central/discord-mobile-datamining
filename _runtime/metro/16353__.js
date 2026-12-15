// _runtime/metro/16353__.js
import module_16354_mod from "16354__.js";

const call = prototype.call;
let module_16354 = module_16354_mod;
if (module_16354) {
  const bind = prototype.bind;
  module_16354 = bind.bind(call, call);
}
if (!module_16354) {
  module_16354 = (arg0) => {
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

export default module_16354;
