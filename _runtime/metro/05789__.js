// _runtime/metro/05789__.js
import _mod19 from "00019__.js";
import _mod5786 from "05786__.js";

const useContext = _mod19.useContext;

export (name) => {
  const tmp = useContext(_mod5786.PortalStateContext);
  if (null === tmp) {
    const _Error = Error;
    const error = new Error("'PortalStateContext' cannot be null, please add 'PortalProvider' to the root component.");
    throw error;
  } else {
    return tmp[name] || [];
  }
}