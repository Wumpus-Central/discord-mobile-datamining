// === Module 16530: ? ===

// Module 16530
import module_16531_mod from "module_16531" /* 16531 */;

const call = prototype.call;
let module_16531 = module_16531_mod;
if (module_16531) {
  const bind = prototype.bind;
  module_16531 = bind.bind(call, call);
}
if (!module_16531) {
  module_16531 = (arg0) => {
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

export default module_16531;