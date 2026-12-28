// === Module 16739: ? ===

// Module 16739
import module_16740_mod from "module_16740" /* 16740 */;

const call = prototype.call;
let module_16740 = module_16740_mod;
if (module_16740) {
  const bind = prototype.bind;
  module_16740 = bind.bind(call, call);
}
if (!module_16740) {
  module_16740 = (arg0) => {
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

export default module_16740;