// === Module 12637: getInvitableGameOrganizationsFullState ===

// Module 12637 (getInvitableGameOrganizationsFullState)
import util from "util" /* 1114 */;
import _modDef2769 from "module_2769" /* 2769 */;
import isGameOrganizationFullDefault from "isGameOrganizationFull" /* 12019 */;
import _slicedToArray from "module_32" /* 32 */;

require = fn;
const constants = fn(12011).GameOrganizationDisplayNouns;
let closure_5 = { kind: "available" };
let closure_6 = { kind: "all_full" };
const size = fn(2);
const result = size.fileFinishedImporting("modules/game_organization_invites/getInvitableGameOrganizationsFullState.tsx");

export default function getInvitableGameOrganizationsFullState(arr) {
  if (null != arr) {
    if (0 !== arr.length) {
      if (arr.every((organization) => isGameOrganizationFullDefault(organization.organization))) {
        if (1 === arr.length) {
          const obj = { kind: "single_full", organization: _slicedToArray(arr, 1)[0].organization };
        }
      } else {
        let tmp = closure_5;
      }
    }
    return tmp;
  }
  tmp = closure_5;
};
export function getGameOrganizationFullSubLabel(data, arg1) {
  let displayNoun = arg1;
  if (arg1 === undefined) {
    displayNoun = constants.GUILD;
  }
  const intl = util.intl;
  return intl.formatToPlainString(_modDef2769.xuM052, { orgName: data.name, displayNoun });
}
export function getInvitableGameOrganizationsFullSubLabel(kind, stateFromStores) {
  kind = kind.kind;
  if ("available" !== kind) {
    if ("single_full" === kind) {
      value = stateFromStores.get(kind.organization.applicationId);
      let displayNoun;
      if (value != null) {
        displayNoun = value.displayNoun;
      }
      if (displayNoun === undefined) {
        displayNoun = constants.GUILD;
      }
      const intl2 = util.intl;
      const obj = { orgName: kind.organization.name, displayNoun };
      return intl2.formatToPlainString(_modDef2769.xuM052, obj);
    } else if ("all_full" === kind) {
      const intl = util.intl;
      return intl.string(_modDef2769.bY80Jh);
    }
  }
}