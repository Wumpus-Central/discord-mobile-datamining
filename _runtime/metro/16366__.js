// === Module 16366: ? ===

// Module 16366
import module_16367_mod from "module_16367" /* 16367 */;

const call = prototype.call;
let module_16367 = module_16367_mod;
if (module_16367) {
  const bind = prototype.bind;
  module_16367 = bind.bind(call, call);
}
if (!module_16367) {
  module_16367 = (arg0) => {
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

export default module_16367;