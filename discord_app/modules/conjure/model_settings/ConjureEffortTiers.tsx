// discord_app/modules/conjure/model_settings/ConjureEffortTiers.tsx
import util from "../../../intl/index.native.tsx";
import _modDef4499 from "../intl/ConjureUntranslated.messages.js";
import ConjureModelLabels from "ConjureModelLabels.tsx";
import _objectWithoutProperties from "../../../../_runtime/metro/00109__objectWithoutProperties.js";

require = fn;
let closure_3 = ["thinking"];
let closure_4 = ["fast"];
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
  if ("simple" === value) {
    const intl2 = util.intl;
    let stringResult = intl2.string(_modDef4499.CxCOHy);
  } else if ("complex" === value) {
    const intl = util.intl;
    stringResult = intl.string(_modDef4499["6EgzdB"]);
  }
  return stringResult;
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
export function conjureWithTier(tier, tier2) {
  let tmp = tier;
  if (tier2 !== tier.tier) {
    const thinking = tier.thinking;
    const obj = {};
    const merged = Object.assign(_objectWithoutProperties(tier, closure_3));
    obj.tier = tier2;
    tmp = obj;
  }
  return tmp;
}
export function conjurePickTierModel(settings, tier, arg2) {
  const obj = {};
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
    const obj = {};
    const merged = Object.assign(tmp);
    obj.fast = true;
    tmp2 = obj;
  }
  return tmp2;
}
export function conjureCanPickModel(choices) {
  return choices.main.length > 0;
}
