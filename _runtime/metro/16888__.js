// _runtime/metro/16888__.js
import module_16889_mod from "16889__.js";

const call = prototype.call;
let module_16889 = module_16889_mod;
if (module_16889) {
  const bind = prototype.bind;
  module_16889 = bind.bind(call, call);
}
if (!module_16889) {
  module_16889 = (arg0) => {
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

export default module_16889;
