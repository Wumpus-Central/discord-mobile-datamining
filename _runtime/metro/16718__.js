// === Module 16718: ? ===

// Module 16718
import module_16719_mod from "module_16719" /* 16719 */;

const call = prototype.call;
let module_16719 = module_16719_mod;
if (module_16719) {
  const bind = prototype.bind;
  module_16719 = bind.bind(call, call);
}
if (!module_16719) {
  module_16719 = (arg0) => {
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

export default module_16719;