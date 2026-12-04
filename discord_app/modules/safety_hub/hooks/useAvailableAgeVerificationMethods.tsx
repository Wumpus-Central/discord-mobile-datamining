// discord_app/modules/safety_hub/hooks/useAvailableAgeVerificationMethods.tsx
import AgeVerificationMethodsV2ActionCreators from "../../age_assurance/AgeVerificationMethodsV2ActionCreators.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/safety_hub/hooks/useAvailableAgeVerificationMethods.tsx");

export function useAvailableAgeVerificationMethods() {
  [tmp2, require] = noop.useState({ methods: null, loading: true });
  const effect = noop.useEffect(() => {
    c0 = false;
    const ageVerificationMethodsV2 = AgeVerificationMethodsV2ActionCreators.getAgeVerificationMethodsV2();
    const nextPromise = ageVerificationMethodsV2.then((methods) =>
      _true(closure_1_1[3]).getAvailableMethodsV2(methods.methods),
    );
    ageVerificationMethodsV2
      .then((methods) => _true(closure_1_1[3]).getAvailableMethodsV2(methods.methods))
      .then((methods) => {
        if (!c0) {
          const obj = { methods, loading: false };
          require(obj);
        }
      })
      .catch(() => {
        if (!c0) {
          require({ methods: null, loading: false });
        }
      });
    return () => {
      c0 = true;
    };
  }, []);
  return tmp2;
}
