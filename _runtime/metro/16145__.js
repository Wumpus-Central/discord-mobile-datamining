// === Module 16145: ? ===

// Module 16145
import module_16146_mod from "module_16146" /* 16146 */;

const call = prototype.call;
let module_16146 = module_16146_mod;
if (module_16146) {
  const bind = prototype.bind;
  module_16146 = bind.bind(call, call);
}
if (!module_16146) {
  module_16146 = (arg0) => {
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

export default module_16146;