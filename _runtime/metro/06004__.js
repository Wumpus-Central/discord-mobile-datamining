// === Module 6004: ? ===

// Module 6004
import _mod19 from "module_19" /* 19 */;
import _mod6001 from "module_6001" /* 6001 */;

const useContext = _mod19.useContext;

export (name) => {
  const tmp = useContext(_mod6001.PortalStateContext);
  if (null === tmp) {
    const _Error = Error;
    const error = new Error("'PortalStateContext' cannot be null, please add 'PortalProvider' to the root component.");
    throw error;
  } else {
    return tmp[name] || [];
  }
}