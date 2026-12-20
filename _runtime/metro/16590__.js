// === Module 16590: ? ===

// Module 16590
import module_16591_mod from "module_16591" /* 16591 */;

const call = prototype.call;
let module_16591 = module_16591_mod;
if (module_16591) {
  const bind = prototype.bind;
  module_16591 = bind.bind(call, call);
}
if (!module_16591) {
  module_16591 = (arg0) => {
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

export default module_16591;