// discord_app/modules/game_organization_invites/getInvitableGameOrganizationsFullState.tsx
import util from "../../intl/index.native.tsx";
import _modDef2685 from "GameOrganizationInvitesUntranslated.messages.js";
import isGameOrganizationFullDefault from "../game_organizations/isGameOrganizationFull.tsx";
import _slicedToArray from "../../../_runtime/metro/00032__.js";

require = fn;
const constants = fn(11582).GameOrganizationDisplayNouns;
let closure_5 = { kind: "available" };
let closure_6 = { kind: "all_full" };
const size = fn(2);
const result = size.fileFinishedImporting(
  "modules/game_organization_invites/getInvitableGameOrganizationsFullState.tsx",
);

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
}
export function getGameOrganizationFullSubLabel(data, arg1) {
  let displayNoun = arg1;
  if (arg1 === undefined) {
    displayNoun = constants.GUILD;
  }
  const intl = util.intl;
  return intl.formatToPlainString(_modDef2685.xuM052, { orgName: data.name, displayNoun });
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
      return intl2.formatToPlainString(_modDef2685.xuM052, obj);
    } else if ("all_full" === kind) {
      const intl = util.intl;
      return intl.string(_modDef2685.bY80Jh);
    }
  }
}
