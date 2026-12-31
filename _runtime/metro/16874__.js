// === Module 16874: ? ===

// Module 16874
import module_16875_mod from "module_16875" /* 16875 */;

const call = prototype.call;
let module_16875 = module_16875_mod;
if (module_16875) {
  const bind = prototype.bind;
  module_16875 = bind.bind(call, call);
}
if (!module_16875) {
  module_16875 = (arg0) => {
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

export default module_16875;