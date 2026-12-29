// _runtime/metro/16790__.js
import module_16791_mod from "16791__.js";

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
