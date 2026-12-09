// === Module 16185: ? ===

// Module 16185
import module_16186_mod from "module_16186" /* 16186 */;

const call = prototype.call;
let module_16186 = module_16186_mod;
if (module_16186) {
  const bind = prototype.bind;
  module_16186 = bind.bind(call, call);
}
if (!module_16186) {
  module_16186 = (arg0) => {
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

export default module_16186;