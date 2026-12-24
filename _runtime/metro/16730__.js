// === Module 16730: ? ===

// Module 16730
import module_16731_mod from "module_16731" /* 16731 */;

const call = prototype.call;
let module_16731 = module_16731_mod;
if (module_16731) {
  const bind = prototype.bind;
  module_16731 = bind.bind(call, call);
}
if (!module_16731) {
  module_16731 = (arg0) => {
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

export default module_16731;