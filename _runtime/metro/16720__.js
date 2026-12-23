// _runtime/metro/16720__.js
import module_16721_mod from "16721__.js";

const call = prototype.call;
let module_16721 = module_16721_mod;
if (module_16721) {
  const bind = prototype.bind;
  module_16721 = bind.bind(call, call);
}
if (!module_16721) {
  module_16721 = (arg0) => {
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

export default module_16721;
