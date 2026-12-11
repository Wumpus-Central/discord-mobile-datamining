// === Module 16227: ? ===

// Module 16227
import module_16228_mod from "module_16228" /* 16228 */;

const call = prototype.call;
let module_16228 = module_16228_mod;
if (module_16228) {
  const bind = prototype.bind;
  module_16228 = bind.bind(call, call);
}
if (!module_16228) {
  module_16228 = (arg0) => {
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

export default module_16228;