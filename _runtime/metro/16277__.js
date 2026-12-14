// === Module 16277: ? ===

// Module 16277
import module_16278_mod from "module_16278" /* 16278 */;

const call = prototype.call;
let module_16278 = module_16278_mod;
if (module_16278) {
  const bind = prototype.bind;
  module_16278 = bind.bind(call, call);
}
if (!module_16278) {
  module_16278 = (arg0) => {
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

export default module_16278;