// _runtime/metro/16731__.js
import module_16732_mod from "16732__.js";

const call = prototype.call;
let module_16732 = module_16732_mod;
if (module_16732) {
  const bind = prototype.bind;
  module_16732 = bind.bind(call, call);
}
if (!module_16732) {
  module_16732 = (arg0) => {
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

export default module_16732;
