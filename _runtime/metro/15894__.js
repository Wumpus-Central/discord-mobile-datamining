// === Module 15894: ? ===

// Module 15894
import module_15895_mod from "module_15895" /* 15895 */;

const call = prototype.call;
let module_15895 = module_15895_mod;
if (module_15895) {
  const bind = prototype.bind;
  module_15895 = bind.bind(call, call);
}
if (!module_15895) {
  module_15895 = (arg0) => {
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

export default module_15895;