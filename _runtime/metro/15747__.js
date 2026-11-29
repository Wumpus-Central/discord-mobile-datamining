// === Module 15747: ? ===

// Module 15747
import module_15748_mod from "module_15748" /* 15748 */;

const call = prototype.call;
let module_15748 = module_15748_mod;
if (module_15748) {
  const bind = prototype.bind;
  module_15748 = bind.bind(call, call);
}
if (!module_15748) {
  module_15748 = (arg0) => {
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

export default module_15748;