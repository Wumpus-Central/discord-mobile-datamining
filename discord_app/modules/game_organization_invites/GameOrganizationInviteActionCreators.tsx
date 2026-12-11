// === Module 12157: GameOrganizationInviteActionCreators ===

// Module 12157 (GameOrganizationInviteActionCreators)
import asyncGeneratorStep from "asyncGeneratorStep" /* 5 */;
import GameOrganizationApplicationConfigStore from "GameOrganizationApplicationConfigStore" /* 11570 */;
import GameOrganizationCharacterEligibilityStore from "GameOrganizationCharacterEligibilityStore" /* 12158 */;
import GameOrganizationInviteStore from "GameOrganizationInviteStore" /* 11566 */;

const require = fn;
const GameOrganizationInviteConstants = fn(11567);
({ GameOrganizationCharacterMode: metroImportDefault, GameOrganizationInviteAcceptFailureReason: closure_8, GameOrganizationInviteAcceptStatus: closure_9, GameOrganizationInviteStates: closure_10, GameOrganizationLinkedGuildJoinStatus: closure_11 } = GameOrganizationInviteConstants);
const Endpoints = fn(1071).Endpoints;
const GameOrganizationGameStore = fn(11827);
let obj = {
  resolveGameOrganizationInvite(arg0) {
    closure_0 = arg0;
    return (async () => {
      if (c5 === 2) {
        c5 = 3;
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
          c5 = 2;
          if (0 === c4) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              const code = tmp7;
              let body;
              closure_128_1 = undefined;
              if (obj16.isDispatching()) {
                c4 = 1;
                c5 = 1;
                const obj5 = { value: Promise.resolve(), done: false };
                return obj5;
              } else {
                const obj6 = { type: "GAME_ORGANIZATION_INVITE_RESOLVE", code };
                tmp3(tmp45[8]).dispatch(obj6);
                c3 = 1;
                const HTTP = code(tmp45[9]).HTTP;
                const obj7 = { url: Endpoints.GAME_ORGANIZATION_INVITE(code), rejectWithError: true };
                c4 = 3;
                c5 = 1;
                const obj8 = { value: HTTP.get(obj7), done: false };
                return obj8;
              }
              obj16 = tmp3(tmp45[8]);
            }
          } else if (1 === tmp7) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 3;
              const obj10 = { value, done: true };
              return obj10;
            } else {
              c5 = 3;
              const obj11 = { value: obj.resolveGameOrganizationInvite(closure_129_0), done: true };
              return obj11;
            }
          } else if (2 === tmp7) {
            c3 = 0;
            closure_128_2 = tmp45;
            const tmp24 = new tmp3(tmp45[10])(closure_128_2);
            closure_128_1 = tmp24;
            const obj12 = { type: "GAME_ORGANIZATION_INVITE_RESOLVE_FAILURE", code: closure_129_0, error: null };
            const obj13 = { code: closure_128_1.code, message: closure_128_1.message, status: closure_128_1.status };
            obj12.error = obj13;
            tmp3(tmp45[8]).dispatch(obj12);
            throw closure_128_2;
          } else if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 0;
            c5 = 3;
            const obj14 = { value, done: true };
            return obj14;
          } else {
            body = value.body;
            const obj15 = { type: "GAME_ORGANIZATION_INVITE_RESOLVE_SUCCESS", code: closure_129_0, invite: body };
            tmp3(tmp45[8]).dispatch(obj15);
            c3 = 0;
            c5 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          }
        } catch (tmp45) {
          if (tmp4 === c3) {
            c5 = tmp2;
            throw tmp45;
          } else {
            c4 = tmp;
          }
        }
      }
    })();
  },
  fetchInvitableGameOrganizations(arg0) {
    closure_0 = arg0;
    return (async () => {
      if (c3 === 2) {
        c3 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp4 === 3) {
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
          c3 = 2;
          if (0 === dependencyMap) {
            if (arg0 === 1) {
              c3 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              const guild_ids = tmp5;
              let body;
              const HTTP = guild_ids(1287).HTTP;
              const request = { url: constants.GAME_ORGANIZATIONS_INVITABLE, query: null, rejectWithError: true };
              const obj4 = { guild_ids };
              request.query = obj4;
              dependencyMap = 1;
              c3 = 1;
              const obj5 = { value: HTTP.get(request), done: false };
              return obj5;
            }
          } else if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 3;
            const obj6 = { value, done: true };
            return obj6;
          } else {
            body = value.body;
            const obj7 = { type: "INVITABLE_GAME_ORGANIZATIONS_FETCH_SUCCESS", guildIds: closure_129_0, gameOrganizations: body };
            tmp2(572).dispatch(obj7);
            c3 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          }
        } catch (tmp13) {
          c3 = tmp;
          throw tmp13;
        }
      }
    })();
  },
  fetchCharacterEligibility(arg0) {
    closure_0 = arg0;
    return (async () => {
      if (c3 === 2) {
        c3 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp4 === 3) {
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
          c3 = 2;
          if (0 === dependencyMap) {
            if (arg0 === 1) {
              c3 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              let body;
              const HTTP = tmp5(1287).HTTP;
              const obj4 = { url: Endpoints.GAME_ORGANIZATION_INVITE_CHARACTERS(tmp5), rejectWithError: true };
              dependencyMap = 1;
              c3 = 1;
              const obj5 = { value: HTTP.get(obj4), done: false };
              return obj5;
            }
          } else if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 3;
            const obj6 = { value, done: true };
            return obj6;
          } else {
            body = value.body;
            const obj7 = { type: "GAME_ORGANIZATION_CHARACTER_ELIGIBILITY_FETCH_SUCCESS", code: closure_129_0, characters: body.characters };
            tmp2(572).dispatch(obj7);
            c3 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          }
        } catch (tmp17) {
          c3 = tmp;
          throw tmp17;
        }
      }
    })();
  },
  acceptGameOrganizationInvite(code, id) {
    closure_0 = code;
    closure_1 = id;
    return (async () => {
      if (c5 === 2) {
        c5 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp6 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          let obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        try {
          c5 = 2;
          if (0 === c4) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              const character_id = tmp3;
              const invite_code = tmp7;
              closure_128_0 = undefined;
              let body;
              c3 = 1;
              const request = { url: Endpoints.GAME_ORGANIZATION_INVITE_JOIN(invite_code), body: null, rejectWithError: true, trackedActionData: null };
              const obj4 = { character_id };
              request.body = obj4;
              const obj5 = {
                event: invite_code(tmp25[12]).NetworkActionNames.GAME_ORGANIZATION_INVITE_ACCEPT,
                properties(ok) {
                          invite = invite.getInvite(invite_code);
                          state = undefined;
                          if (invite != null) {
                            state = invite.state;
                          }
                          let tmp4 = null;
                          if (state === constants2.RESOLVED) {
                            tmp4 = invite;
                          }
                          let body = null;
                          if (ok.ok) {
                            body = ok.body;
                          }
                          let prop;
                          if (body != null) {
                            prop = body.game_organization_join_failure_reason;
                          }
                          let guild_join_status;
                          if (body != null) {
                            guild_join_status = body.guild_join_status;
                          }
                          const obj2 = { invite_code, inviter_id: null, character_mode: null, eligible_characters: null, join_status: null, join_failure_reason: null, guild_join_status: null, application_id: null, game_organization_id: null, linked_guild_id: null };
                          let inviterId;
                          if (tmp4 != null) {
                            inviterId = tmp4.inviterId;
                          }
                          obj2.inviter_id = inviterId;
                          let tmp9;
                          if (null != tmp4) {
                            tmp9 = closure_2_7[config.getConfig(config, tmp4.application.id).characterMode];
                          }
                          obj2.character_mode = tmp9;
                          characters = characters.getCharacters(invite_code);
                          let length;
                          if (characters != null) {
                            length = characters.filter((eligible) => eligible.eligible).length;
                          }
                          obj2.eligible_characters = length;
                          let tmp13;
                          if (null != body) {
                            tmp13 = constants[body.game_organization_join_status];
                          }
                          obj2.join_status = tmp13;
                          let tmp15;
                          if (null != prop) {
                            tmp15 = closure_2_8[prop];
                          }
                          obj2.join_failure_reason = tmp15;
                          let tmp17;
                          if (null != guild_join_status) {
                            tmp17 = closure_2_11[guild_join_status];
                          }
                          obj2.guild_join_status = tmp17;
                          id = undefined;
                          if (tmp4 != null) {
                            id = tmp4.application.id;
                          }
                          obj2.application_id = id;
                          let id1;
                          if (tmp4 != null) {
                            id1 = tmp4.organization.id;
                          }
                          obj2.game_organization_id = id1;
                          let guildId;
                          if (tmp4 != null) {
                            guildId = tmp4.guildId;
                          }
                          obj2.linked_guild_id = guildId;
                          return invite_code(closure_2[7]).exact(obj2);
                        }
              };
              request.trackedActionData = obj5;
              c4 = 2;
              c5 = 1;
              const obj6 = { value: character_id(tmp25[11]).post(request), done: false };
              return obj6;
            }
          } else if (1 === tmp7) {
            c3 = 0;
            closure_128_2 = tmp25;
            const tmp23 = new character_id(tmp25[10])(closure_128_2);
            throw tmp23;
          } else if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 0;
            c5 = 3;
            const obj7 = { value, done: true };
            return obj7;
          } else {
            closure_128_0 = value;
            body = closure_128_0.body;
            if (body.game_organization_join_status === constants.JOINED) {
              const obj9 = { type: "GAME_ORGANIZATION_INVITE_ACCEPT_SUCCESS", code: closure_129_0 };
              character_id(tmp25[8]).dispatch(obj9);
              obj = character_id(tmp25[8]);
            }
            c3 = 0;
            c5 = 3;
            const obj10 = { value: body, done: true };
            return obj10;
          }
        } catch (tmp25) {
          if (tmp4 === c3) {
            c5 = tmp2;
            throw tmp25;
          } else {
            c4 = tmp;
          }
        }
      }
    })();
  }
};
const size = fn(2);
const result = size.fileFinishedImporting("modules/game_organization_invites/GameOrganizationInviteActionCreators.tsx");

export default obj;