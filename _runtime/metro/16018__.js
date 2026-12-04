// === Module 16018: ? ===

// Module 16018
import module_16019_mod from "module_16019" /* 16019 */;

const call = prototype.call;
let module_16019 = module_16019_mod;
if (module_16019) {
  const bind = prototype.bind;
  module_16019 = bind.bind(call, call);
}
if (!module_16019) {
  module_16019 = (arg0) => {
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

export default module_16019;