// discord_app/modules/conjure/model_settings/ConjureEffortTiers.tsx
import util from "../../../intl/index.native.tsx";
import _modDef4381 from "../intl/ConjureUntranslated.messages.js";
import ConjureModelLabels from "ConjureModelLabels.tsx";
import _objectWithoutProperties from "../../../../_runtime/metro/00109__objectWithoutProperties.js";

require = fn;
let closure_3 = ["thinking"];
let closure_4 = ["fast"];
let obj = { simple: _modDef4381.Mqb8mc, balanced: _modDef4381.zCZfA6, complex: _modDef4381["8l2atm"] };
const CONJURE_MODEL_TIERS = fn(19185).CONJURE_MODEL_TIERS;
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/model_settings/ConjureEffortTiers.tsx");

export function conjureTierLabel(value) {
  let stringResult = value;
  const modelTierMessageResult = ConjureModelLabels.modelTierMessage(value);
  if (null != modelTierMessageResult) {
    const intl = util.intl;
    stringResult = intl.string(modelTierMessageResult);
  }
  return stringResult;
}
export function conjureTierDescription(value) {
  const intl = util.intl;
  return intl.string(obj[value]);
}
export function conjureTierModel(settings, tiers, tier) {
  const models = settings.models;
  let model;
  if (models != null) {
    model = models[tier];
  }
  if (model == null) {
    model = tiers[tier].model;
  }
  if (model == null) {
    model = null;
  }
  return model;
}
export function conjureWithTier(settings, tier2) {
  let tmp = settings;
  if (tier2 !== settings.tier) {
    const thinking = settings.thinking;
    obj = {};
    const merged = Object.assign(_objectWithoutProperties(settings, closure_3));
    obj.tier = tier2;
    tmp = obj;
  }
  return tmp;
}
export function conjurePickTierModel(settings, tier, arg2) {
  obj = {};
  const merged = Object.assign(settings);
  const obj2 = {};
  const merged1 = Object.assign(settings.models);
  obj2[tier] = arg2;
  obj.models = obj2;
  return obj;
}
export function conjureCeilingSupportsFast(settings, tiers, main) {
  ({ tier, models } = settings);
  let model;
  if (models != null) {
    model = models[tier];
  }
  if (model == null) {
    model = tiers[tier].model;
  }
  if (model == null) {
    model = null;
  }
  let tmp3 = null != model;
  if (tmp3) {
    const found = main.find((id) => id.id === model);
    let supports_fast;
    if (found != null) {
      supports_fast = found.supports_fast;
    }
    tmp3 = true === supports_fast;
  }
  return tmp3;
}
export function conjureNormalizeFast(conjurePickTierModelResult) {
  const tmp = _objectWithoutProperties(conjurePickTierModelResult, closure_4);
  let tmp2 = tmp;
  if (true === conjurePickTierModelResult.fast) {
    obj = {};
    const merged = Object.assign(tmp);
    obj.fast = true;
    tmp2 = obj;
  }
  return tmp2;
}
export function conjureCanPickModel(choices) {
  return choices.main.length > 0;
}
export function conjureTierAvailable(value) {
  return "complex" !== value;
}
export const CONJURE_UNAVAILABLE_TIER_STOPS = CONJURE_MODEL_TIERS.flatMap((item, index) => {
  if ("complex" !== item) {
    items = [];
  } else {
    items = [index];
  }
  return items;
});
export function conjureTierStopLabel(value) {
  const modelTierMessageResult = ConjureModelLabels.modelTierMessage(value);
  let stringResult = value;
  if (null != modelTierMessageResult) {
    const intl = util.intl;
    stringResult = intl.string(modelTierMessageResult);
  }
  let combined = stringResult;
  if ("complex" === value) {
    const intl2 = util.intl;
    const _HermesInternal = HermesInternal;
    combined = "" + stringResult + ", " + intl2.string(_modDef4381["17yEQw"]);
  }
  return combined;
}
