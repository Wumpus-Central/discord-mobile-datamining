// discord_app/modules/conjure/agent_activity/ConjureStatusLabels.tsx
import util from "../../../intl/index.native.tsx";
import _modDef4499 from "../intl/ConjureUntranslated.messages.js";
import ConjureUsageTypes from "../usage/ConjureUsageTypes.tsx";

require = fn;
function thinkingLabel(retry) {
  ({ activity, compacting } = retry);
  if (compacting === undefined) {
    compacting = false;
  }
  retry = retry.retry;
  if (retry === undefined) {
    retry = null;
  }
  let flag = retry.saving;
  if (flag === undefined) {
    flag = false;
  }
  let flag2 = retry.restoring;
  if (flag2 === undefined) {
    flag2 = false;
  }
  let flag3 = retry.remixing;
  if (flag3 === undefined) {
    flag3 = false;
  }
  let flag4 = retry.recalling;
  if (flag4 === undefined) {
    flag4 = false;
  }
  let flag5 = retry.controlling;
  if (flag5 === undefined) {
    flag5 = false;
  }
  let flag6 = retry.publishPending;
  if (flag6 === undefined) {
    flag6 = false;
  }
  let flag7 = retry.publishing;
  if (flag7 === undefined) {
    flag7 = false;
  }
  let flag8 = retry.publishAdds;
  if (flag8 === undefined) {
    flag8 = false;
  }
  let tmp2 = null != activity;
  if (tmp2) {
    tmp2 = "end" !== activity.phase;
  }
  if (flag5) {
    let xnCAaP = _modDef4499["1jqaAc"];
  } else if (flag6) {
  } else if (flag7) {
  } else if (flag2) {
    xnCAaP = _modDef4499.M4KI5F;
  } else if (flag3) {
    xnCAaP = _modDef4499.j8tmjK;
  } else if (flag4) {
    xnCAaP = items[0];
  } else if (flag) {
    xnCAaP = _modDef4499.mKK6wB;
  } else if (null != retry) {
    xnCAaP = _modDef4499.rOmyii;
  } else {
    const tmp5 = _modDef4499;
    if (compacting) {
      xnCAaP = tmp5.xnCAaP;
    } else {
      xnCAaP = tmp2 ? tmp5.izrt52 : tmp5.L9EDub;
    }
  }
  return xnCAaP;
}
function thinkingLabelText(thinkingLabelResult, retry, arg2) {
  let nowResult = arg2;
  if (arg2 === undefined) {
    const _performance = performance;
    nowResult = performance.now();
  }
  if (thinkingLabelResult === _modDef4499.rOmyii) {
    let num;
    if (retry != null) {
      num = retry.attempt;
    }
    if (num == null) {
      num = 1;
    }
    let num3 = 0;
    if (null != retry) {
      const _Math = Math;
      const bound = Math.min(retry.backoffMs, retry.retryAt - nowResult);
      let num4 = 0;
      if (bound > 0) {
        const _Math2 = Math;
        num4 = Math.ceil(bound / 1000);
      }
      num3 = num4;
    }
    if (num3 > 0) {
      const intl3 = util.intl;
      const obj2 = { attempt: num, seconds: num3 };
      let formatToPlainStringResult = intl3.formatToPlainString(thinkingLabelResult, obj2);
    } else {
      const intl2 = util.intl;
      const obj = { attempt: num };
      formatToPlainStringResult = intl2.formatToPlainString(_modDef4499.QCyJyp, obj);
    }
    return formatToPlainStringResult;
  } else {
    const intl = util.intl;
    return intl.string(thinkingLabelResult);
  }
}
const items = [
  _modDef4499["AX+5lk"],
  _modDef4499.VAU6A7,
  _modDef4499["1emysd"],
  _modDef4499.EXHX3L,
  _modDef4499.ChslmX,
];
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/agent_activity/ConjureStatusLabels.tsx");

export const INDICATOR_PASS_MS = 1000;
export const INDICATOR_PASS_STAGGER_MS = 1800;
export const RECALLING_LINES = items;
export function isPublishLineSwitch(line, children) {
  const intl = util.intl;
  let tmp4 = line === intl.string(_modDef4499.xCdlEF);
  if (!tmp4) {
    const intl2 = util.intl;
    tmp4 = line === intl2.string(_modDef4499["igiq+L"]);
  }
  if (!tmp4) {
    const intl3 = util.intl;
    tmp4 = line === intl3.string(_modDef4499.Rhx0rn);
  }
  if (!tmp4) {
    const intl4 = util.intl;
    tmp4 = line === intl4.string(_modDef4499.ygxMYI);
  }
  const intl5 = util.intl;
  let tmp5 = children === intl5.string(_modDef4499.xCdlEF);
  if (!tmp5) {
    const intl6 = util.intl;
    tmp5 = children === intl6.string(_modDef4499["igiq+L"]);
  }
  if (!tmp5) {
    const intl7 = util.intl;
    tmp5 = children === intl7.string(_modDef4499.Rhx0rn);
  }
  if (!tmp5) {
    const intl8 = util.intl;
    tmp5 = children === intl8.string(_modDef4499.ygxMYI);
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
export function connectionLabel(tmp2Result39) {
  if ("connecting" === tmp2Result39) {
    const intl3 = util.intl;
    return intl3.string(_modDef4499["ECl+Dx"]);
  } else if ("closed" === tmp2Result39) {
    const intl2 = util.intl;
    return intl2.string(_modDef4499.mQZSp1);
  } else if ("failed" === tmp2Result39) {
    const intl = util.intl;
    return intl.string(_modDef4499.xzJSZ6);
  }
}
export { thinkingLabel };
export function retrySecondsLeft(backoffMs, arg1) {
  const bound = Math.min(backoffMs.backoffMs, backoffMs.retryAt - arg1);
  let num = 0;
  if (bound > 0) {
    const _Math = Math;
    num = Math.ceil(bound / 1000);
  }
  return num;
}
export { thinkingLabelText };
export function retrySpokenLine(retry) {
  const intl = util.intl;
  return intl.formatToPlainString(_modDef4499.KlMGai, { attempt: retry.attempt });
}
export function thinkingLine(retry, arg1) {
  return thinkingLabelText(thinkingLabel(retry), retry.retry, arg1);
}
export function runesUsedLabels(projectUsage) {
  const runesFromUsdResult = ConjureUsageTypes.runesFromUsd(projectUsage.cost_usd);
  const obj2 = { text: null, aria: null };
  const intl = util.intl;
  obj2.text = intl.formatToPlainString(_modDef4499.gMuw5d, { mp: runesFromUsdResult.toLocaleString() });
  const intl2 = util.intl;
  obj2.aria = intl2.formatToPlainString(_modDef4499.Z4LvGa, { mp: runesFromUsdResult, turns: projectUsage.turns });
  return obj2;
}
