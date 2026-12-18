// discord_app/modules/conjure/linked_apps/conjureLinkedAppData.tsx
import util from "../../../intl/index.native.tsx";
import _modDef4462 from "../intl/ConjureUntranslated.messages.js";
import size from "../../../../_runtime/metro/00002__.js";

let obj = { live: _modDef4462["PeX+1n"], preview: _modDef4462["Gtd/KL"] };
let obj2 = { gets: _modDef4462.aiHmSc, sends: _modDef4462.i1D8eM, both: _modDef4462.QEIP5j };
const result = size.fileFinishedImporting("modules/conjure/linked_apps/conjureLinkedAppData.tsx");

export function linkedAppCallerSides(caller, callerHasPreview) {
  const live_unavailable_reason = callerHasPreview.live_unavailable_reason;
  let tmp = typeof live_unavailable_reason === "string";
  if (typeof live_unavailable_reason === "string") {
    obj2 = { callerLiveUnavailableReason: callerHasPreview.live_unavailable_reason };
    tmp = obj2;
  }
  const merged = Object.assign(tmp);
  return {
    caller: caller.names[callerHasPreview.project_id],
    target: caller.name,
    targetLive: caller.live,
    targetHasPreview: caller.hasPreview,
    callerHasPreview: callerHasPreview.has_preview,
    callerHostedExternally: true === callerHasPreview.live_hosted_externally,
  };
}
export function linkedAppTargetSides(caller, live) {
  return {
    caller: caller.name,
    target: caller.names[live.project_id],
    targetLive: live.live,
    targetHasPreview: live.has_preview,
    callerHasPreview: caller.hasPreview,
    callerHostedExternally: false,
  };
}
export function linkedAppSettings(sides, build) {
  if (sides.targetHasPreview) {
    obj = { caller: null, target: null };
    ({ caller: obj.caller, target: obj.target } = sides);
    let str2 = "published";
    if (sides.callerHasPreview) {
      str2 = "auto";
    }
    if ("preview" === build) {
      obj2 = { testDataToggle: null, legacyLiveUsesPreview: true, fixLiveBuild: str2, note: null };
      const intl5 = util.intl;
      obj2.note = intl5.formatToPlainString(_modDef4462["U+jxta"], obj);
      let tmp6 = obj2;
    } else {
      const obj3 = { testDataToggle: null, legacyLiveUsesPreview: false, fixLiveBuild: null, note: null };
      if (sides.targetLive) {
        let tmp7 = null;
        if (sides.callerHasPreview) {
          const obj4 = { label: null, description: null, checked: null, buildFor: null };
          const intl2 = util.intl;
          obj4.label = intl2.string(_modDef4462["5mm4Eu"]);
          const intl3 = util.intl;
          const obj5 = { target: sides.target };
          obj4.description = intl3.formatToPlainString(_modDef4462["7PCPT1"], obj5);
          let str4 = "preview";
          if ("published" === build) {
            str4 = "live";
          }
          obj4.checked = "preview" === str4;
          obj4.buildFor = function buildFor(arg0) {
            let str = "published";
            if (arg0) {
              str = "auto";
            }
            return str;
          };
          tmp7 = obj4;
        }
        obj3.testDataToggle = tmp7;
        obj3.fixLiveBuild = str2;
        let formatToPlainStringResult = null;
        if (!sides.callerHasPreview) {
          const intl4 = util.intl;
          const obj6 = { target: sides.target };
          formatToPlainStringResult = intl4.formatToPlainString(_modDef4462.QhPlAe, obj6);
        }
        obj3.note = formatToPlainStringResult;
        tmp6 = obj3;
      } else {
        obj3.fixLiveBuild = str2;
        const intl = util.intl;
        const obj7 = { target: sides.target };
        obj3.note = intl.formatToPlainString(_modDef4462.LDcVj4, obj7);
        tmp6 = obj3;
      }
    }
    return tmp6;
  } else {
    return null;
  }
}
export function linkedAppDataSummary(sides, build) {
  if (sides.targetHasPreview) {
    const intl = util.intl;
    const formatToPlainString = intl.formatToPlainString;
    const tmp6 = _modDef4462;
    if (sides.callerHasPreview) {
      let str5 = "preview";
      if ("published" === build) {
        str5 = "live";
      }
      obj2 = { preview: null, live: null };
      const intl3 = util.intl;
      obj2.preview = intl3.string(obj[str5]);
      let str6 = "live";
      if ("preview" === build) {
        str6 = "preview";
      }
      const intl4 = util.intl;
      obj2.live = intl4.string(obj[str6]);
      let formatToPlainStringResult = formatToPlainString(tmp6.MZuPO3, obj2);
    } else {
      let str = "live";
      if ("preview" === build) {
        str = "preview";
      }
      obj = { live: null };
      const intl2 = util.intl;
      obj.live = intl2.string(obj[str]);
      formatToPlainStringResult = formatToPlainString(tmp6.Tt5ih9, obj);
    }
    return formatToPlainStringResult;
  } else {
    return null;
  }
}
export function linkedAppPurpose(link_purpose) {
  let str;
  if (link_purpose != null) {
    str = link_purpose.trim();
  }
  if (str == null) {
    str = "";
  }
  let sum = null;
  if ("" !== str) {
    const charAtResult = str.charAt(0);
    sum = str.charAt(0).toLocaleUpperCase() + str.slice(1);
    const toLocaleUpperCaseResult = str.charAt(0).toLocaleUpperCase();
  }
  return sum;
}
export function linkedAppHeaderAria(caller, flow) {
  const intl = util.intl;
  if (null == flow) {
    let tkCyiM = _modDef4462.tkCyiM;
  } else {
    tkCyiM = obj2[flow];
  }
  return intl.formatToPlainString(tkCyiM, { caller: caller.caller, target: caller.target });
}
