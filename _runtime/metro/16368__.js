// _runtime/metro/16368__.js
import module_16369_mod from "16369__.js";

const call = prototype.call;
let module_16369 = module_16369_mod;
if (module_16369) {
  const bind = prototype.bind;
  module_16369 = bind.bind(call, call);
}
if (!module_16369) {
  module_16369 = (arg0) => {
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

export default module_16369;
