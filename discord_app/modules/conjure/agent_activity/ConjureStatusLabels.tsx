// discord_app/modules/conjure/agent_activity/ConjureStatusLabels.tsx
import util from "../../../intl/index.native.tsx";
import _modDef4381 from "../intl/ConjureUntranslated.messages.js";
import ConjureUsageTypes from "../usage/ConjureUsageTypes.tsx";

require = fn;
function thinkingLabel(saving) {
  ({ activity, compacting } = saving);
  if (compacting === undefined) {
    compacting = false;
  }
  let flag = saving.saving;
  if (flag === undefined) {
    flag = false;
  }
  let flag2 = saving.restoring;
  if (flag2 === undefined) {
    flag2 = false;
  }
  let flag3 = saving.remixing;
  if (flag3 === undefined) {
    flag3 = false;
  }
  let flag4 = saving.recalling;
  if (flag4 === undefined) {
    flag4 = false;
  }
  let flag5 = saving.controlling;
  if (flag5 === undefined) {
    flag5 = false;
  }
  let flag6 = saving.publishPending;
  if (flag6 === undefined) {
    flag6 = false;
  }
  let flag7 = saving.publishing;
  if (flag7 === undefined) {
    flag7 = false;
  }
  let flag8 = saving.publishAdds;
  if (flag8 === undefined) {
    flag8 = false;
  }
  let tmp = null != activity;
  if (tmp) {
    tmp = "end" !== activity.phase;
  }
  if (flag5) {
    let xnCAaP = _modDef4381["1jqaAc"];
  } else if (flag6) {
  } else if (flag7) {
  } else if (flag2) {
    xnCAaP = _modDef4381.M4KI5F;
  } else if (flag3) {
    xnCAaP = _modDef4381.j8tmjK;
  } else if (flag4) {
    xnCAaP = items[0];
  } else {
    const tmp4 = _modDef4381;
    if (flag) {
      xnCAaP = tmp4.mKK6wB;
    } else if (compacting) {
      xnCAaP = tmp4.xnCAaP;
    } else {
      xnCAaP = tmp ? tmp4.izrt52 : tmp4.L9EDub;
    }
  }
  return xnCAaP;
}
const items = [
  _modDef4381["AX+5lk"],
  _modDef4381.VAU6A7,
  _modDef4381["1emysd"],
  _modDef4381.EXHX3L,
  _modDef4381.ChslmX,
];
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/agent_activity/ConjureStatusLabels.tsx");

export const INDICATOR_PASS_MS = 1000;
export const INDICATOR_PASS_STAGGER_MS = 1800;
export const RECALLING_LINES = items;
export function isPublishLineSwitch(line, text) {
  const intl = util.intl;
  let tmp4 = line === intl.string(_modDef4381.xCdlEF);
  if (!tmp4) {
    const intl2 = util.intl;
    tmp4 = line === intl2.string(_modDef4381["igiq+L"]);
  }
  if (!tmp4) {
    const intl3 = util.intl;
    tmp4 = line === intl3.string(_modDef4381.Rhx0rn);
  }
  if (!tmp4) {
    const intl4 = util.intl;
    tmp4 = line === intl4.string(_modDef4381.ygxMYI);
  }
  const intl5 = util.intl;
  let tmp5 = text === intl5.string(_modDef4381.xCdlEF);
  if (!tmp5) {
    const intl6 = util.intl;
    tmp5 = text === intl6.string(_modDef4381["igiq+L"]);
  }
  if (!tmp5) {
    const intl7 = util.intl;
    tmp5 = text === intl7.string(_modDef4381.Rhx0rn);
  }
  if (!tmp5) {
    const intl8 = util.intl;
    tmp5 = text === intl8.string(_modDef4381.ygxMYI);
  }
  return tmp4 !== tmp5;
}
export function recallingLine(current) {
  const intl = util.intl;
  return intl.string(items[current % items.length]);
}
export function isRecallingLine(current) {
  closure_0 = current;
  return items.some((item) => {
    const intl = util.intl;
    return intl.string(item) === closure_0;
  });
}
export function connectionLabel(stateFromStores8) {
  if ("connecting" === stateFromStores8) {
    const intl3 = util.intl;
    return intl3.string(_modDef4381["ECl+Dx"]);
  } else if ("closed" === stateFromStores8) {
    const intl2 = util.intl;
    return intl2.string(_modDef4381.mQZSp1);
  } else if ("failed" === stateFromStores8) {
    const intl = util.intl;
    return intl.string(_modDef4381.xzJSZ6);
  }
}
export { thinkingLabel };
export function thinkingLine(saving) {
  const intl = util.intl;
  return intl.string(thinkingLabel(saving));
}
export function runesUsedLabels(projectUsage) {
  const runesFromUsdResult = ConjureUsageTypes.runesFromUsd(projectUsage.cost_usd);
  const obj2 = { text: null, aria: null };
  const intl = util.intl;
  obj2.text = intl.formatToPlainString(_modDef4381.gMuw5d, { mana: runesFromUsdResult.toLocaleString() });
  const intl2 = util.intl;
  obj2.aria = intl2.formatToPlainString(_modDef4381.Z4LvGa, { mana: runesFromUsdResult, turns: projectUsage.turns });
  return obj2;
}
