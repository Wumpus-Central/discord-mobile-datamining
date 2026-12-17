// === Module 16407: ? ===

// Module 16407
import module_16408_mod from "module_16408" /* 16408 */;

const call = prototype.call;
let module_16408 = module_16408_mod;
if (module_16408) {
  const bind = prototype.bind;
  module_16408 = bind.bind(call, call);
}
if (!module_16408) {
  module_16408 = (arg0) => {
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

export default module_16408;