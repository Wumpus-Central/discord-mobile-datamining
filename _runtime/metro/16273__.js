// === Module 16273: ? ===

// Module 16273
import module_16274_mod from "module_16274" /* 16274 */;

const call = prototype.call;
let module_16274 = module_16274_mod;
if (module_16274) {
  const bind = prototype.bind;
  module_16274 = bind.bind(call, call);
}
if (!module_16274) {
  module_16274 = (arg0) => {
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

export default module_16274;