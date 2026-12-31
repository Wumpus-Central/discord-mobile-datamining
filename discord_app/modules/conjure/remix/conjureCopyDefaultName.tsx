// discord_app/modules/conjure/remix/conjureCopyDefaultName.tsx
import util from "../../../intl/index.native.tsx";
import _modDef4499 from "../intl/ConjureUntranslated.messages.js";
import ConjureProjectTypes from "../projects/ConjureProjectTypes.tsx";
import size from "../../../../_runtime/metro/00002__.js";

const re3 = /[\uD800-\uDBFF]$/;
const result = size.fileFinishedImporting("modules/conjure/remix/conjureCopyDefaultName.tsx");

export default function conjureCopyDefaultName(str) {
  let flag = arg1;
  if (arg1 === undefined) {
    flag = false;
  }
  const trimmed = str.trim();
  if (flag) {
    const _Math = Math;
    const intl = util.intl;
    const bound = Math.max(
      0,
      ConjureProjectTypes.MAX_PROJECT_NAME_LENGTH -
        intl.formatToPlainString(_modDef4499.F6fHag, { projectName: "" }).length,
    );
    let trimEndResult = trimmed;
    if (trimmed.length > bound) {
      const replaced = trimmed.slice(0, bound).replace(re3, "");
      trimEndResult = replaced.trimEnd();
      const str3 = trimmed.slice(0, bound);
    }
    const intl2 = util.intl;
    const obj = { projectName: trimEndResult };
    return intl2.formatToPlainString(_modDef4499.F6fHag, obj);
  } else {
    const MAX_PROJECT_NAME_LENGTH = ConjureProjectTypes.MAX_PROJECT_NAME_LENGTH;
    let trimEndResult1 = trimmed;
    if (trimmed.length > MAX_PROJECT_NAME_LENGTH) {
      str = trimmed.slice(0, MAX_PROJECT_NAME_LENGTH);
      const replaced1 = str.replace(re3, "");
      trimEndResult1 = replaced1.trimEnd();
    }
    return trimEndResult1;
  }
}
export function hasConjureCopyNameCollision(name, id, ownedProjects) {
  closure_0 = id;
  items = sharedProjects;
  if (sharedProjects === undefined) {
    items = [];
  }
  let trimmed = name.name.trim();
  const toLocaleLowerCaseResult = trimmed.toLocaleLowerCase();
  c1 = toLocaleLowerCaseResult;
  let tmp2 = "" !== toLocaleLowerCaseResult;
  if (tmp2) {
    if (null != id && name.guild_id === id) {
      tmp2 = tmp4;
    } else {
      if (null != id) {
        const items1 = [];
        HermesBuiltin.arraySpread(
          items,
          HermesBuiltin.arraySpread(
            ownedProjects.filter((guild_id) => guild_id.guild_id === closure_0),
            0,
          ),
        );
        let found = items1;
      } else {
        found = ownedProjects.filter((guild_id) => null == guild_id.guild_id);
      }
      found.some((name) => {
        const trimmed = name.name.trim();
        return trimmed.toLocaleLowerCase() === c1;
      });
    }
  }
  return tmp2;
}
