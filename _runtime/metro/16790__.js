// === Module 16790: ? ===

// Module 16790
import module_16791_mod from "module_16791" /* 16791 */;

const call = prototype.call;
let module_16791 = module_16791_mod;
if (module_16791) {
  const bind = prototype.bind;
  module_16791 = bind.bind(call, call);
}
if (!module_16791) {
  module_16791 = (arg0) => {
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

export default module_16791;