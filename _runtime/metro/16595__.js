// === Module 16595: ? ===

// Module 16595
import module_16596_mod from "module_16596" /* 16596 */;

const call = prototype.call;
let module_16596 = module_16596_mod;
if (module_16596) {
  const bind = prototype.bind;
  module_16596 = bind.bind(call, call);
}
if (!module_16596) {
  module_16596 = (arg0) => {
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

export default module_16596;