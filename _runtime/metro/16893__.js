// === Module 16893: ? ===

// Module 16893
import module_16894_mod from "module_16894" /* 16894 */;

const call = prototype.call;
let module_16894 = module_16894_mod;
if (module_16894) {
  const bind = prototype.bind;
  module_16894 = bind.bind(call, call);
}
if (!module_16894) {
  module_16894 = (arg0) => {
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

export default module_16894;