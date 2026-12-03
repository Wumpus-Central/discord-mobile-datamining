// === Module 15949: ? ===

// Module 15949
import module_15950_mod from "module_15950" /* 15950 */;

const call = prototype.call;
let module_15950 = module_15950_mod;
if (module_15950) {
  const bind = prototype.bind;
  module_15950 = bind.bind(call, call);
}
if (!module_15950) {
  module_15950 = (arg0) => {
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

export default module_15950;