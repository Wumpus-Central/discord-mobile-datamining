// === Module 16274: ? ===

// Module 16274
import module_16275_mod from "module_16275" /* 16275 */;

const call = prototype.call;
let module_16275 = module_16275_mod;
if (module_16275) {
  const bind = prototype.bind;
  module_16275 = bind.bind(call, call);
}
if (!module_16275) {
  module_16275 = (arg0) => {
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

export default module_16275;