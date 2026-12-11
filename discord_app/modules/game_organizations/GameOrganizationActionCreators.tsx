// discord_app/modules/game_organizations/GameOrganizationActionCreators.tsx
import DispatcherDefault from "../../Dispatcher.tsx";
import HTTPUtils from "../../../discord_common/js/packages/http-utils/HTTPUtils.tsx";
import asyncGeneratorStep from "../../../_runtime/00005_asyncGeneratorStep.js";
import ApplicationRecord from "../../records/ApplicationRecord.tsx";

require = fn;
let closure_6 = async function _fetchGameOrganization() {
  c5 = 0;
  c6 = 0;
  c4 = 0;
  return (async (arg0) => {
    if (c6 === 2) {
      c6 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp6 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj3 = { value, done: true };
        return obj3;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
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
            const obj5 = { value, done: true };
            return obj5;
          } else {
            closure_2 = tmp3;
            closure_1 = tmp7;
            closure_129_0 = guildId;
            let body;
            let game_organization;
            let application;
            let application_config;
            let game;
            closure_129_6 = undefined;
            closure_129_7 = undefined;
            closure_129_8 = undefined;
            if (null != guildId) {
              const obj6 = { type: "GAME_ORGANIZATION_FETCH_START", guildId };
              DispatcherDefault.dispatch(obj6);
              c4 = 1;
              const HTTP = HTTPUtils.HTTP;
              const obj7 = { url: Endpoints.GAME_ORGANIZATION(guildId), rejectWithError: true };
              c5 = 2;
              c6 = 1;
              const obj8 = { value: HTTP.get(obj7), done: false };
              return obj8;
            } else {
              c6 = 3;
            }
          }
        } else if (1 === tmp7) {
          c4 = 0;
          closure_129_9 = closure_3;
          const aPIError = new closure_130_0(closure_130_2[8]).APIError(closure_129_9);
          closure_129_8 = aPIError;
          const obj9 = { type: "GAME_ORGANIZATION_FETCH_FAILURE", guildId: closure_129_0, error: closure_129_8 };
          closure_130_1(closure_130_2[5]).dispatch(obj9);
          throw closure_129_9;
        } else if (arg0 === 1) {
          c6 = 3;
          throw value;
        } else if (arg0 !== 2) {
          body = value.body;
          game_organization = body.game_organization;
          application = body.application;
          application_config = body.application_config;
          game = body.game;
          closure_129_6 = closure_130_0(closure_130_2[7]).gameOrganizationFromServer(game_organization);
          closure_129_7 = closure_130_4.createFromServer(application);
          const obj10 = closure_130_0(closure_130_2[7]);
          const obj12 = {
            type: "GAME_ORGANIZATION_FETCH_SUCCESS",
            gameOrganization: closure_129_6,
            application: closure_129_7,
            applicationConfig: application_config,
            game,
          };
          closure_130_1(closure_130_2[5]).dispatch(obj12);
          c4 = 0;
          const obj11 = closure_130_1(closure_130_2[5]);
        }
        c4 = 0;
        c6 = 3;
        const obj = { value, done: true };
        return obj;
      } catch (tmp31) {
        closure_3 = tmp31;
        if (tmp4 === c4) {
          c6 = tmp2;
          throw tmp31;
        } else {
          c5 = tmp;
        }
      }
    }
  })();
};
let closure_7 = async function _fetchLinkableGameOrganizations(arg0) {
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
      return { value: "IconComponent", done: "IconComponent" };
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
          closure_129_0 = closure_0;
          let body;
          let game_organizations;
          let application_config;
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
        closure_129_4 = closure_3;
        const aPIError = new closure_130_0(closure_130_2[8]).APIError(closure_129_4);
        throw aPIError;
      } else if (arg0 === 1) {
        c6 = 3;
        throw value;
      } else if (arg0 === 2) {
        c4 = 0;
        c6 = 3;
        const obj7 = { value, done: true };
        return obj7;
      } else {
        body = value.body;
        game_organizations = body.game_organizations;
        application_config = body.application_config;
        const obj8 = {
          type: "LINKABLE_GAME_ORGANIZATIONS_FETCH_SUCCESS",
          applicationId: closure_129_0,
          applicationConfig: application_config,
        };
        closure_130_1(closure_130_2[5]).dispatch(obj8);
        c4 = 0;
        c6 = 3;
        const obj = {
          value: game_organizations.map(closure_130_0(closure_130_2[7]).linkableGameOrganizationFromServer),
          done: true,
        };
        return obj;
      }
    } catch (tmp19) {
      closure_3 = tmp19;
      if (tmp4 === c4) {
        c6 = tmp2;
        throw tmp19;
      } else {
        c5 = tmp;
      }
    }
  }
};
let closure_8 = async function _linkGameOrganization(arg0) {
  if (c6 === 2) {
    c6 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp7 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      const obj2 = { value, done: true };
      return obj2;
    } else {
      return { value: "IconComponent", done: "IconComponent" };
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
          closure_1 = tmp8;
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
          let body;
          c5 = 1;
          c6 = 1;
          return { value: "format", done: null };
        }
      } else if (1 === tmp8) {
        if (arg0 === 1) {
          c6 = 3;
          throw value;
        } else if (arg0 === 2) {
          c6 = 3;
          const obj4 = { value, done: true };
          return obj4;
        } else {
          c4 = 1;
          const HTTP = closure_130_0(closure_130_2[6]).HTTP;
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
          const obj7 = { value: HTTP.put(request), done: false };
          return obj7;
        }
      } else if (2 === tmp8) {
        c4 = 0;
        closure_129_5 = closure_3;
        const aPIError = new closure_130_0(closure_130_2[8]).APIError(closure_129_5);
        throw aPIError;
      } else {
        if (3 === tmp8) {
          c4 = 0;
          c6 = 3;
        } else if (arg0 === 1) {
          c6 = 3;
          throw value;
        } else if (arg0 !== 2) {
          body = value.body;
          c4 = 2;
          const obj9 = {
            type: "GAME_ORGANIZATION_LINK_SUCCESS",
            gameOrganization: null,
            applicationConfig: null,
            game: null,
          };
          const obj6 = closure_130_1(closure_130_2[5]);
          obj9.gameOrganization = closure_130_0(closure_130_2[7]).gameOrganizationFromServer(body.game_organization);
          obj9.applicationConfig = body.application_config;
          obj9.game = body.game;
          obj6.dispatch(obj9);
          c4 = 0;
          const obj8 = closure_130_0(closure_130_2[7]);
        }
        c4 = 0;
        c6 = 3;
        const obj = { value, done: true };
        return obj;
      }
    } catch (tmp21) {
      closure_3 = tmp21;
      if (tmp5 === c4) {
        c6 = tmp3;
        throw tmp21;
      } else if (tmp2 === tmp23) {
        c5 = tmp;
      } else {
        c5 = tmp3;
      }
    }
  }
};
let closure_9 = async function _unlinkGameOrganization(arg0) {
  if (c6 === 2) {
    c6 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp7 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      const obj2 = { value, done: true };
      return obj2;
    } else {
      return { value: "IconComponent", done: "IconComponent" };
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
          closure_1 = tmp5;
          closure_129_0 = undefined;
          closure_129_1 = undefined;
          ({ gameOrganizationId: closure_129_0, applicationId: closure_129_1 } = closure_0);
          c5 = 1;
          c6 = 1;
          return { value: "format", done: null };
        }
      } else if (1 === tmp8) {
        if (arg0 === 1) {
          c6 = 3;
          throw value;
        } else if (arg0 === 2) {
          c6 = 3;
          const obj4 = { value, done: true };
          return obj4;
        } else {
          c4 = 1;
          const HTTP = closure_130_0(closure_130_2[6]).HTTP;
          const request = {
            url: closure_130_5.GAME_ORGANIZATION_LINK(closure_129_0),
            query: null,
            rejectWithError: true,
          };
          const obj5 = { application_id: closure_129_1 };
          request.query = obj5;
          c5 = 3;
          c6 = 1;
          const obj6 = { value: HTTP.del(request), done: false };
          return obj6;
        }
      } else if (2 === tmp8) {
        c4 = 0;
        closure_129_2 = closure_3;
        const aPIError = new closure_130_0(closure_130_2[8]).APIError(closure_129_2);
        throw aPIError;
      } else if (arg0 === 1) {
        c6 = 3;
        throw value;
      } else if (arg0 === 2) {
        c4 = 0;
        c6 = 3;
        const obj = { value, done: true };
        return obj;
      } else {
        c4 = 0;
        c6 = 3;
        return { value: "IconComponent", done: "IconComponent" };
      }
    } catch (tmp21) {
      closure_3 = tmp21;
      if (tmp4 === c4) {
        c6 = tmp2;
        throw tmp21;
      } else {
        c5 = tmp;
      }
    }
  }
};
const Endpoints = fn(1071).Endpoints;
const GameOrganizationApplicationConfigStore = fn(11570);
const GameOrganizationGameStore = fn(11827);
const size = fn(2);
const result = size.fileFinishedImporting("modules/game_organizations/GameOrganizationActionCreators.tsx");

export function fetchGameOrganization() {
  const self = this;
  const apply = closure_6.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function fetchLinkableGameOrganizations() {
  const self = this;
  const apply = closure_7.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function linkGameOrganization() {
  const self = this;
  const apply = closure_8.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function unlinkGameOrganization() {
  const self = this;
  const apply = closure_9.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
