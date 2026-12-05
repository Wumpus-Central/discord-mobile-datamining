// discord_app/modules/game_organizations/GameOrganizationActionCreators.tsx
import DispatcherDefault from "../../Dispatcher.tsx";
import HTTPUtils from "../../../discord_common/js/packages/http-utils/HTTPUtils.tsx";
import asyncGeneratorStep from "../../../_runtime/00005_asyncGeneratorStep.js";
import ApplicationRecord from "../../records/ApplicationRecord.tsx";

require = fn;
function fetchGameOrganization() {
  const self = this;
  const apply = closure_7.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_7 = async function _fetchGameOrganization() {
  c6 = 0;
  c7 = 0;
  c5 = 0;
  return (async (arg0) => {
    if (c7 === 2) {
      c7 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp6 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj3 = { value, done: true };
        return obj3;
      } else {
        return { value: "JSON", done: "JSON" };
      }
    } else {
      try {
        c7 = 2;
        if (0 === c6) {
          if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c7 = 3;
            const obj5 = { value, done: true };
            return obj5;
          } else {
            closure_3 = tmp3;
            closure_2 = tmp7;
            closure_130_0 = guildId;
            let body;
            let game_organization;
            let application;
            let application_config;
            closure_130_5 = undefined;
            closure_130_6 = undefined;
            closure_130_7 = undefined;
            if (null != guildId) {
              const obj6 = { type: "GAME_ORGANIZATION_FETCH_START", guildId };
              DispatcherDefault.dispatch(obj6);
              c5 = 1;
              const HTTP = HTTPUtils.HTTP;
              const obj7 = { url: Endpoints.GAME_ORGANIZATION(guildId), rejectWithError: true };
              c6 = 2;
              c7 = 1;
              const obj8 = { value: HTTP.get(obj7), done: false };
              return obj8;
            } else {
              c7 = 3;
            }
          }
        } else if (1 === tmp7) {
          c5 = 0;
          closure_130_8 = closure_4;
          const aPIError = new closure_131_0(closure_131_2[6]).APIError(closure_130_8);
          closure_130_7 = aPIError;
          const obj9 = { type: "GAME_ORGANIZATION_FETCH_FAILURE", guildId: closure_130_0, error: closure_130_7 };
          closure_131_1(closure_131_2[3]).dispatch(obj9);
          throw closure_130_8;
        } else if (arg0 === 1) {
          c7 = 3;
          throw value;
        } else if (arg0 !== 2) {
          body = value.body;
          game_organization = body.game_organization;
          application = body.application;
          application_config = body.application_config;
          closure_130_5 = closure_131_0(closure_131_2[5]).gameOrganizationFromServer(game_organization);
          closure_130_6 = closure_131_4.createFromServer(application);
          const obj10 = closure_131_0(closure_131_2[5]);
          const obj12 = {
            type: "GAME_ORGANIZATION_FETCH_SUCCESS",
            gameOrganization: closure_130_5,
            application: closure_130_6,
            displayNoun: null,
          };
          let display_noun;
          if (application_config != null) {
            display_noun = application_config.display_noun;
          }
          displayNoun = display_noun;
          if (display_noun == null) {
            displayNoun = null;
          }
          obj12.displayNoun = displayNoun;
          closure_131_1(closure_131_2[3]).dispatch(obj12);
          c5 = 0;
          const obj11 = closure_131_1(closure_131_2[3]);
        }
        c5 = 0;
        c7 = 3;
        const obj = { value, done: true };
        return obj;
      } catch (tmp34) {
        closure_4 = tmp34;
        if (tmp4 === c5) {
          c7 = tmp2;
          throw tmp34;
        } else {
          c6 = tmp;
        }
      }
    }
  })();
};
let closure_8 = async function _fetchLinkableGameOrganizations(arg0) {
  if (c6 === 2) {
    c6 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp6 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      const obj2 = { value, done: true };
      return obj2;
    } else {
      return { value: "JSON", done: "JSON" };
    }
  } else {
    try {
      c6 = 2;
      if (0 === c5) {
        if (arg0 === 1) {
          c6 = 3;
          throw value;
        } else if (arg0 === 2) {
          c6 = 3;
          const obj3 = { value, done: true };
          return obj3;
        } else {
          closure_2 = tmp3;
          closure_1 = tmp7;
          c4 = 1;
          const HTTP = HTTPUtils.HTTP;
          const obj4 = { url: Endpoints.LINKABLE_GAME_ORGANIZATIONS(closure_0), rejectWithError: true };
          c5 = 2;
          c6 = 1;
          const obj5 = { value: HTTP.get(obj4), done: false };
          return obj5;
        }
      } else if (1 === tmp7) {
        c4 = 0;
        closure_129_0 = closure_3;
        const aPIError = new closure_130_0(closure_130_2[6]).APIError(closure_129_0);
        throw aPIError;
      } else if (arg0 === 1) {
        c6 = 3;
        throw value;
      } else if (arg0 === 2) {
        c4 = 0;
        c6 = 3;
        const obj6 = { value, done: true };
        return obj6;
      } else {
        const game_organizations = value.body.game_organizations;
        c4 = 0;
        c6 = 3;
        const obj = {
          value: game_organizations.map(closure_130_0(closure_130_2[5]).linkableGameOrganizationFromServer),
          done: true,
        };
        return obj;
      }
    } catch (tmp26) {
      closure_3 = tmp26;
      if (tmp4 === c4) {
        c6 = tmp2;
        throw tmp26;
      } else {
        c5 = tmp;
      }
    }
  }
};
let closure_9 = async function _linkGameOrganization(arg0) {
  if (c6 === 2) {
    c6 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp8 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      const obj2 = { value, done: true };
      return obj2;
    } else {
      return { value: "JSON", done: "JSON" };
    }
  } else {
    try {
      c6 = 2;
      if (0 === c5) {
        if (arg0 === 1) {
          c6 = 3;
          throw value;
        } else if (arg0 === 2) {
          c6 = 3;
          const obj3 = { value, done: true };
          return obj3;
        } else {
          closure_2 = tmp4;
          closure_1 = tmp6;
          closure_129_0 = undefined;
          closure_129_1 = undefined;
          closure_129_2 = undefined;
          closure_129_3 = undefined;
          ({
            guildId: closure_129_0,
            gameOrganizationId: closure_129_1,
            applicationId: closure_129_2,
            channelLinkChoices: closure_129_3,
          } = closure_0);
          c5 = 1;
          c6 = 1;
          return { value: "formatToPlainString", done: true };
        }
      } else if (1 === tmp9) {
        if (arg0 === 1) {
          c6 = 3;
          throw value;
        } else if (arg0 === 2) {
          c6 = 3;
          const obj4 = { value, done: true };
          return obj4;
        } else {
          c4 = 1;
          const HTTP = closure_130_0(closure_130_2[4]).HTTP;
          const request = { url: closure_130_5.GAME_ORGANIZATIONS, body: null, rejectWithError: true };
          const obj5 = {
            guild_id: closure_129_0,
            game_organization_id: closure_129_1,
            application_id: closure_129_2,
            channel_link_options: closure_129_3,
          };
          request.body = obj5;
          c5 = 4;
          c6 = 1;
          const obj6 = { value: HTTP.put(request), done: false };
          return obj6;
        }
      } else if (2 === tmp9) {
        c4 = 0;
        closure_129_4 = closure_3;
        const aPIError = new closure_130_0(closure_130_2[6]).APIError(closure_129_4);
        throw aPIError;
      } else {
        if (3 === tmp9) {
          c4 = 0;
          c6 = 3;
        } else if (4 === tmp9) {
          if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 0;
            c6 = 3;
            const obj7 = { value, done: true };
            return obj7;
          } else {
            c4 = 2;
            c5 = 5;
            c6 = 1;
            const obj8 = { value: closure_130_6(closure_129_0), done: false };
            return obj8;
          }
        } else if (arg0 === 1) {
          c6 = 3;
          throw value;
        } else if (arg0 !== 2) {
          c4 = 0;
        }
        c4 = 0;
        c6 = 3;
        const obj = { value, done: true };
        return obj;
      }
    } catch (tmp26) {
      closure_3 = tmp26;
      if (tmp5 === c4) {
        c6 = tmp3;
        throw tmp26;
      } else if (tmp2 === tmp28) {
        c5 = tmp;
      } else {
        c5 = tmp3;
      }
    }
  }
};
const Endpoints = fn(1071).Endpoints;
const size = fn(2);
const result = size.fileFinishedImporting("modules/game_organizations/GameOrganizationActionCreators.tsx");

export { fetchGameOrganization };
export function fetchLinkableGameOrganizations() {
  const self = this;
  const apply = closure_8.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function linkGameOrganization() {
  const self = this;
  const apply = closure_9.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
