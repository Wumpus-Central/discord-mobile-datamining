// _runtime/metro/16853__.js
import module_16854_mod from "16854__.js";

const call = prototype.call;
let module_16854 = module_16854_mod;
if (module_16854) {
  const bind = prototype.bind;
  module_16854 = bind.bind(call, call);
}
if (!module_16854) {
  module_16854 = (arg0) => {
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

export default module_16854;
