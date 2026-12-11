// === Module 5840: ? ===

// Module 5840
import _mod19 from "module_19" /* 19 */;
import _mod5837 from "module_5837" /* 5837 */;

const useContext = _mod19.useContext;

export (name) => {
  const tmp = useContext(_mod5837.PortalStateContext);
  if (null === tmp) {
    const _Error = Error;
    const error = new Error("'PortalStateContext' cannot be null, please add 'PortalProvider' to the root component.");
    throw error;
  } else {
    return tmp[name] || [];
  }
}