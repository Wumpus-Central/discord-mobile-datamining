// discord_app/modules/conjure/share/useConjureDemoProgress.tsx
import util from "../../../intl/index.native.tsx";
import _modDef4497 from "../intl/ConjureUntranslated.messages.js";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/share/useConjureDemoProgress.tsx");

export default function useConjureDemoProgress(active) {
  closure_0 = active;
  let num = arg1;
  if (arg1 === undefined) {
    num = 0;
  }
  const tmp = _slicedToArray(noop.useState({ active, resetKey: num }), 2);
  const first = tmp[0];
  [tmp4, tmp5] = noop.useState(0);
  c1 = tmp5;
  if (!tmp6) {
    const obj3 = { active, resetKey: num };
    tmp[1](obj3);
    tmp5(0);
  }
  items = [active, num];
  const effect = noop.useEffect(() => {
    if (closure_0) {
      const _Date = Date;
      closure_0 = Date.now();
      const _setInterval = setInterval;
      const interval = setInterval(() => {
        c1(Math.max(0, Date.now() - closure_0));
      }, 250);
      return () => clearInterval(closure_1);
    }
  }, items);
  const obj4 = { progress: Math.round(8 + 86 * (1 - Math.exp(-tmp4 / 18000))), label: null, showSlowHint: null };
  const intl = util.intl;
  obj4.label = intl.string(_modDef4497.n5k0XM);
  obj4.showSlowHint = tmp4 >= 6000;
  return obj4;
}
