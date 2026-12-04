// === Module 16017: ? ===

// Module 16017
import module_16018_mod from "module_16018" /* 16018 */;

const call = prototype.call;
let module_16018 = module_16018_mod;
if (module_16018) {
  const bind = prototype.bind;
  module_16018 = bind.bind(call, call);
}
if (!module_16018) {
  module_16018 = (arg0) => {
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

export default module_16018;