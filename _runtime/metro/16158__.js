// === Module 16158: ? ===

// Module 16158
import module_16159_mod from "module_16159" /* 16159 */;

const call = prototype.call;
let module_16159 = module_16159_mod;
if (module_16159) {
  const bind = prototype.bind;
  module_16159 = bind.bind(call, call);
}
if (!module_16159) {
  module_16159 = (arg0) => {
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

export default module_16159;