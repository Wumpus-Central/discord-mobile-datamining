// discord_app/modules/quests/BountyActionCreators.tsx
import LoggerDefault from "../debug/Logger.tsx";
import DispatcherDefault from "../../Dispatcher.tsx";
import DurationsDefault from "../../utils/Durations.tsx";
import HTTPUtils from "../../../discord_common/js/packages/http-utils/HTTPUtils.tsx";
import SessionHeartbeatScheduler from "../analytics_sessions/SessionHeartbeatScheduler.tsx";
import SessionAdGenerator from "../analytics_sessions/SessionAdGenerator.tsx";
import QuestDataUtils from "utils/QuestDataUtils.tsx";
import asyncGeneratorStep from "../../../_runtime/00005_asyncGeneratorStep.js";
import AdDeliveryStore from "../ads/AdDeliveryStore.tsx";
import NetworkStore from "../../stores/NetworkStore.tsx";
import BountyStore from "BountyStore.tsx";
import QuestStore from "QuestStore.tsx";

require = fn;
function fetchBountiesAndDispatch() {
  const self = this;
  const apply = closure_14.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_14 = async function _fetchBountiesAndDispatch(arg0) {
  const fetchedAt = tmp3;
  ({ placement: closure_130_0, sharedAdRefresh } = closure_0);
  if (sharedAdRefresh === undefined) {
    sharedAdRefresh = false;
  }
  closure_130_1 = sharedAdRefresh;
  closure_130_2 = closure_1;
  await "format";
  closure_131_1(closure_131_2[9]).dispatch({ type: "BOUNTIES_FETCH_QUEST_HOME_BOUNTIES_BEGIN" });
  if (closure_130_1) {
    closure_131_1(closure_131_2[9]).dispatch({ type: "QUESTS_FETCH_QUEST_TO_DELIVER_BEGIN", placement: closure_130_0 });
    closure_131_1(closure_131_2[9]);
  }
  const _Date = Date;
  closure_130_3 = Date.now();
  await closure_130_2();
  if (2 === tmp7) {
    c5 = 0;
    closure_130_10 = request_id;
    closure_130_9 = new closure_131_1(closure_131_2[13])(closure_130_10);
    closure_131_1(closure_131_2[9]).dispatch({
      type: "BOUNTIES_FETCH_QUEST_HOME_BOUNTIES_FAILURE",
      placement: closure_130_0,
      error: closure_130_9,
    });
    if (closure_130_1) {
      closure_131_1(closure_131_2[9]).dispatch({
        type: "QUESTS_FETCH_QUEST_TO_DELIVER_FAILURE",
        placement: closure_130_0,
        error: closure_130_9,
      });
      closure_131_1(closure_131_2[9]);
    }
    c7 = 3;
    closure_131_1(closure_131_2[9]);
    new closure_131_1(closure_131_2[13])(closure_130_10);
  } else if (arg0 === 1) {
    c7 = 3;
    throw value;
  } else if (arg0 !== 2) {
    closure_130_4 = value;
    const _Map = Map;
    closure_130_5 = new Map();
    const decisions = closure_130_4.decisions;
    closure_130_6 = decisions.flatMap((creative) => {
      if (null != creative.creative) {
        if (creative.creative.creative_type === closure_0(dependencyMap[10]).AdCreativeType.BOUNTY) {
          const bountyFromServerResult = closure_0(dependencyMap[11]).bountyFromServer(
            creative.creative.creative_content,
          );
          const tmpResult = closure_0(dependencyMap[11]);
          const obj = { fetchedAt, requestId: request_id.request_id, creative: null };
          const obj2 = { type: closure_0(dependencyMap[10]).AdCreativeType.BOUNTY, bounty: bountyFromServerResult };
          obj.creative = obj2;
          const result = closure_1_5.set(
            bountyFromServerResult.id,
            closure_0(dependencyMap[12]).questAdDecisionFromAdDecision(creative, obj),
          );
          items = [bountyFromServerResult];
          return items;
        }
      }
      return [];
    });
    closure_131_1(closure_131_2[9]).dispatch({
      type: "BOUNTIES_FETCH_QUEST_HOME_BOUNTIES_SUCCESS",
      bounties: closure_130_6,
      placement: closure_130_0,
      adDecisionsByAdCreativeId: closure_130_5,
      fetchedAt: closure_130_3,
    });
    if (!closure_130_1) {
      c5 = 0;
    } else {
      closure_130_7 = closure_131_0(closure_131_2[12]).resolveResponseTtl(closure_130_4.batch_ttl_seconds);
      const _Array = Array;
      closure_130_8 = Array.from(closure_130_5.values(), (ttlMillis) => {
        const obj = {};
        const merged = Object.assign(ttlMillis);
        obj.ttlMillis = Math.min(ttlMillis.ttlMillis, closure_1_7);
        return obj;
      });
      closure_131_0(closure_131_2[12]);
      let obj14 = {
        type: "QUESTS_FETCH_QUEST_TO_DELIVER_SUCCESS",
        placement: closure_130_0,
        fetchedAt: closure_130_3,
        adDecisions: null,
      };
      if (closure_130_8.length > 0) {
        items = closure_130_8;
      } else {
        items = [{ creative: null, fetchedAt: closure_130_3, ttlMillis: closure_130_7 }];
      }
      obj14.adDecisions = items;
      obj14 = closure_131_1(closure_131_2[9]).dispatch(obj14);
      closure_131_1(closure_131_2[9]);
    }
    closure_131_1(closure_131_2[9]);
    new Map();
  }
  return value;
};
let closure_15 = async function _fetchQuestHomeBounties(arg0) {
  if (c5 === 2) {
    c5 = 3;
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
          closure_3 = tmp5;
          closure_2 = tmp2;
          closure_130_1 = undefined;
          closure_130_0 = closure_0;
          let flag = closure_1;
          if (closure_1 === undefined) {
            flag = false;
          }
          closure_130_1 = flag;
          c4 = 1;
          c5 = 1;
          return { value: "format", done: null };
        }
      } else {
        if (1 === tmp5) {
          if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            if (closure_130_1) {
              let isFetchingQuestHomeBounties = closure_131_4.isFetchingAdToDeliverByPlacement(closure_130_0);
            } else {
              isFetchingQuestHomeBounties = closure_131_6.isFetchingQuestHomeBounties;
            }
            if (!isFetchingQuestHomeBounties) {
              const obj5 = { placement: closure_130_0, sharedAdRefresh: closure_130_1 };
              c4 = 2;
              c5 = 1;
              const obj6 = {
                value: closure_131_13(
                  obj5,
                  closure_131_3(async () => {
                    await tmp2(6072).getSession();
                    closure_128_0 = value;
                    const orRefreshAdSession = tmp2(9738).getOrRefreshAdSession();
                    const HTTP = tmp2(1287).HTTP;
                    const request = {
                      url: constants.QUESTS_GET_DECISIONS,
                      query: null,
                      rejectWithError: false,
                      context: null,
                    };
                    const obj7 = {
                      placement: closure_129_0,
                      client_ad_session_id: orRefreshAdSession.uuid,
                      client_heartbeat_session_id: null,
                      num_decisions_requested: 5,
                    };
                    if (closure_128_0 != null) {
                      const uuid = closure_128_0.uuid;
                    }
                    obj7.client_heartbeat_session_id = uuid;
                    request.query = obj7;
                    request.context = { connection_type: type.getType() };
                    await HTTP.get(request);
                    return value.body;
                  }),
                ),
                done: false,
              };
              return obj6;
            }
          }
        } else if (arg0 === 1) {
          c5 = 3;
          throw value;
        } else if (arg0 === 2) {
          c5 = 3;
          const obj = { value, done: true };
          return obj;
        }
        c5 = 3;
        return { value: "IconComponent", done: "IconComponent" };
      }
    } catch (tmp16) {
      c5 = tmp;
      throw tmp16;
    }
  }
};
let closure_16 = async function _fetchBountyPreview(arg0) {
  if (c6 === 2) {
    c6 = 3;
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
          closure_4 = tmp5;
          closure_3 = tmp2;
          closure_131_2 = undefined;
          closure_131_0 = closure_0;
          closure_131_1 = closure_1;
          let flag = closure_2;
          if (closure_2 === undefined) {
            flag = false;
          }
          closure_131_2 = flag;
          c5 = 1;
          c6 = 1;
          return { value: "format", done: null };
        }
      } else {
        if (1 === tmp5) {
          if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else if (!closure_132_6.isFetchingQuestHomeBounties) {
            const obj5 = { placement: closure_131_1, sharedAdRefresh: closure_131_2 };
            c5 = 2;
            c6 = 1;
            const obj6 = {
              value: closure_132_13(
                obj5,
                closure_132_3(async () => {
                  const _URLSearchParams = URLSearchParams;
                  closure_0 = 0;
                  items = [];
                  closure_0 = HermesBuiltin.arraySpread(
                    closure_2_0.map((item) => {
                      items = ["ad_creative_ids", item];
                      return items;
                    }),
                    closure_0,
                  );
                  const _String = String;
                  const items1 = ["placement", String(closure_2_1)];
                  items[closure_0] = items1;
                  closure_0 = closure_0 + 1;
                  const HTTP = closure_0(c2[16]).HTTP;
                  const _HermesInternal = HermesInternal;
                  await HTTP.get({
                    url: "" + constants.QUESTS_CREATIVE_PREVIEW + "?" + new URLSearchParams(items).toString(),
                    rejectWithError: false,
                  });
                  return value.body;
                }),
              ),
              done: false,
            };
            return obj6;
          }
        } else if (arg0 === 1) {
          c6 = 3;
          throw value;
        } else if (arg0 === 2) {
          c6 = 3;
          const obj = { value, done: true };
          return obj;
        }
        c6 = 3;
        return { value: "IconComponent", done: "IconComponent" };
      }
    } catch (tmp14) {
      c6 = tmp;
      throw tmp14;
    }
  }
};
let closure_17 = async function _fetchQuestBarCreativePreview(arg0) {
  if (c9 === 2) {
    c9 = 3;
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
      c9 = 2;
      if (0 === c8) {
        if (arg0 === 1) {
          c9 = 3;
          throw value;
        } else if (arg0 === 2) {
          c9 = 3;
          const obj3 = { value, done: true };
          return obj3;
        } else {
          closure_5 = tmp3;
          closure_4 = tmp7;
          closure_132_0 = closure_0;
          closure_132_1 = closure_1;
          closure_132_2 = undefined;
          closure_132_3 = undefined;
          closure_132_4 = undefined;
          closure_132_5 = undefined;
          let body;
          closure_132_7 = undefined;
          closure_132_8 = undefined;
          closure_132_9 = undefined;
          const _Date4 = Date;
          const sum = Date.now() + closure_2_11;
          closure_132_2 = sum;
          if (fetchingAdToDeliverByPlacement.isFetchingAdToDeliverByPlacement(closure_1)) {
            const _Date2 = Date;
            if (Date.now() < sum) {
              const promise = new Promise((arg0) => {
                closure_0 = arg0;
                c1 = false;
                timeout = setTimeout(() => {
                  c1 = true;
                  closure_0();
                }, timeout - Date.now());
                const result = closure_1_4.addConditionalChangeListener(() => {
                  let tmp = !c1;
                  if (!c1) {
                    let flag = fetchingAdToDeliverByPlacement.isFetchingAdToDeliverByPlacement(closure_2_1);
                    if (!flag) {
                      const _clearTimeout = clearTimeout;
                      clearTimeout(closure_2);
                      closure_0();
                      flag = false;
                    }
                    tmp = flag;
                  }
                  return tmp;
                });
              });
              c8 = 1;
              c9 = 1;
              const obj5 = { value: promise, done: false };
              return obj5;
            }
          }
        }
      } else if (1 === tmp7) {
        if (arg0 === 1) {
          c9 = 3;
          throw value;
        } else if (arg0 === 2) {
          c9 = 3;
          const obj6 = { value, done: true };
          return obj6;
        } else if (closure_133_4.isFetchingAdToDeliverByPlacement(closure_132_1)) {
          const _Date = Date;
        }
      } else if (2 === tmp7) {
        c7 = 0;
        closure_132_10 = closure_6;
        const obj7 = { error: closure_132_10, adCreativeId: closure_132_0, status: null };
        let status;
        if (closure_132_10 != null) {
          status = closure_132_10.status;
        }
        obj7.status = status;
        closure_133_12.error("Failed to fetch dock creative preview for adCreativeId", obj7);
        const obj8 = { type: "QUESTS_FETCH_QUEST_TO_DELIVER_FAILURE", placement: closure_132_1, error: null };
        const tmp87 = new closure_133_1(closure_133_2[13])(closure_132_10);
        obj8.error = tmp87;
        closure_133_1(closure_133_2[9]).dispatch(obj8);
        c9 = 3;
        return { value: null, done: true };
      } else if (arg0 === 1) {
        c9 = 3;
        throw value;
      } else if (arg0 === 2) {
        c7 = 0;
        c9 = 3;
        const obj10 = { value, done: true };
        return obj10;
      } else {
        closure_132_5 = value;
        body = closure_132_5.body;
        const decisions = body.decisions;
        let first;
        if (decisions != null) {
          first = decisions[0];
        }
        c2 = first;
        if (first == null) {
          c2 = null;
        }
        closure_132_7 = c2;
        let creative;
        if (closure_132_7 != null) {
          creative = closure_132_7.creative;
        }
        c3 = creative;
        if (creative == null) {
          c3 = null;
        }
        closure_132_8 = c3;
        closure_132_9 = closure_133_0(closure_133_2[19]).adCreativeFromServer(closure_132_8);
        if (null == closure_132_9) {
          const obj11 = { adCreativeId: closure_132_0, creativeType: null };
          let creative_type;
          if (closure_132_8 != null) {
            creative_type = closure_132_8.creative_type;
          }
          obj11.creativeType = creative_type;
          closure_133_12.error("Creative preview returned no renderable creative", obj11);
          const obj12 = { type: "QUESTS_FETCH_QUEST_TO_DELIVER_FAILURE", placement: closure_132_1, error: null };
          const obj14 = { status: closure_132_5.status, body: closure_132_5.body };
          const tmp64 = new closure_133_1(closure_133_2[13])(obj14);
          obj12.error = tmp64;
          closure_133_1(closure_133_2[9]).dispatch(obj12);
          const obj4 = closure_133_1(closure_133_2[9]);
        } else {
          const obj15 = {
            type: "QUESTS_FETCH_QUEST_TO_DELIVER_SUCCESS",
            creative: closure_132_9,
            adDecisionData: null,
            adContext: null,
            metadataSealed: null,
            trafficMetadataSealed: null,
            provenanceMetadataSealed: null,
            responseTtlSeconds: 300,
            placement: null,
            fetchedAt: null,
          };
          let ad_id;
          if (closure_132_7 != null) {
            const ad_identifiers = closure_132_7.ad_identifiers;
            if (ad_identifiers != null) {
              ad_id = ad_identifiers.ad_id;
            }
          }
          const obj16 = {
            ad_id,
            adset_id: null,
            ad_set_id: null,
            campaign_id: null,
            creative_id: null,
            creative_type: null,
            decision_id: null,
            is_targeted: null,
          };
          let adset_id;
          if (closure_132_7 != null) {
            const ad_identifiers2 = closure_132_7.ad_identifiers;
            if (ad_identifiers2 != null) {
              adset_id = ad_identifiers2.adset_id;
            }
          }
          obj16.adset_id = adset_id;
          let ad_set_id;
          if (closure_132_7 != null) {
            const ad_identifiers3 = closure_132_7.ad_identifiers;
            if (ad_identifiers3 != null) {
              ad_set_id = ad_identifiers3.ad_set_id;
            }
          }
          obj16.ad_set_id = ad_set_id;
          let campaign_id;
          if (closure_132_7 != null) {
            const ad_identifiers4 = closure_132_7.ad_identifiers;
            if (ad_identifiers4 != null) {
              campaign_id = ad_identifiers4.campaign_id;
            }
          }
          obj16.campaign_id = campaign_id;
          let creative_id;
          if (closure_132_7 != null) {
            const ad_identifiers5 = closure_132_7.ad_identifiers;
            if (ad_identifiers5 != null) {
              creative_id = ad_identifiers5.creative_id;
            }
          }
          obj16.creative_id = creative_id;
          let creative_type1;
          if (closure_132_7 != null) {
            const ad_identifiers6 = closure_132_7.ad_identifiers;
            if (ad_identifiers6 != null) {
              creative_type1 = ad_identifiers6.creative_type;
            }
          }
          obj16.creative_type = creative_type1;
          obj16.decision_id = body.request_id;
          let ad_identifiers1;
          if (closure_132_7 != null) {
            ad_identifiers1 = closure_132_7.ad_identifiers;
          }
          obj16.is_targeted = null != ad_identifiers1;
          obj15.adDecisionData = obj16;
          let ad_context;
          if (closure_132_7 != null) {
            ad_context = closure_132_7.ad_context;
          }
          obj15.adContext = ad_context;
          let metadata_sealed;
          if (closure_132_7 != null) {
            metadata_sealed = closure_132_7.metadata_sealed;
          }
          obj15.metadataSealed = metadata_sealed;
          let prop;
          if (closure_132_7 != null) {
            prop = closure_132_7.traffic_metadata_sealed;
          }
          obj15.trafficMetadataSealed = prop;
          let prop1;
          if (closure_132_7 != null) {
            prop1 = closure_132_7.provenance_metadata_sealed;
          }
          obj15.provenanceMetadataSealed = prop1;
          obj15.placement = closure_132_1;
          obj15.fetchedAt = closure_132_3;
          closure_133_1(closure_133_2[9]).dispatch(obj15);
          const obj20 = closure_133_1(closure_133_2[9]);
        }
        c7 = 0;
        c9 = 3;
        const obj = closure_133_0(closure_133_2[19]);
      }
      if (closure_132_1 === closure_133_0(closure_133_2[17]).AdPlacement.DESKTOP_ACCOUNT_PANEL_AREA) {
        const BountiesDesktopQuestBarExperiment = closure_133_0(closure_133_2[18]).BountiesDesktopQuestBarExperiment;
        const obj17 = { location: closure_133_9.BOUNTY_PREVIEW_LINK };
        if (!BountiesDesktopQuestBarExperiment.getConfig(obj17).enabled) {
          c9 = 3;
          return { value: null, done: true };
        }
      }
      const _Date3 = Date;
      closure_132_3 = Date.now();
      const obj18 = { type: "QUESTS_FETCH_QUEST_TO_DELIVER_BEGIN", placement: closure_132_1 };
      closure_133_1(closure_133_2[9]).dispatch(obj18);
      c7 = 1;
      const _URLSearchParams = URLSearchParams;
      items = ["ad_creative_ids", closure_132_0];
      const items1 = [items];
      const _String = String;
      const items2 = ["placement", String(closure_132_1)];
      items1[1] = items2;
      const uRLSearchParams = new URLSearchParams(items1);
      closure_132_4 = uRLSearchParams;
      const HTTP = closure_133_0(closure_133_2[16]).HTTP;
      const obj19 = { url: null, rejectWithError: false };
      const _HermesInternal = HermesInternal;
      obj19.url = "" + closure_133_10.QUESTS_CREATIVE_PREVIEW + "?" + closure_132_4.toString();
      c8 = 3;
      c9 = 1;
      const obj21 = { value: HTTP.get(obj19), done: false };
      return obj21;
    } catch (tmp129) {
      closure_6 = tmp129;
      if (tmp4 === c7) {
        c9 = tmp2;
        throw tmp129;
      } else {
        c8 = tmp;
      }
    }
  }
};
let closure_18 = async function _claimBountyReward() {
  closure_1 = arg1;
  c6 = 0;
  c7 = 0;
  c5 = 0;
  return (async (arg0, value) => {
    if (c7 === 2) {
      c7 = 3;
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
        c7 = 2;
        if (0 === c6) {
          if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c7 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            closure_3 = tmp3;
            closure_2 = tmp7;
            closure_130_0 = bountyId;
            closure_130_1 = closure_1;
            closure_130_2 = undefined;
            let orRefreshAdSession;
            let adMetadataSealed;
            let adTrafficMetadataSealed;
            closure_130_6 = undefined;
            if (claimingBountyReward.isClaimingBountyReward(bountyId)) {
              c7 = 3;
            } else {
              const obj4 = { type: "BOUNTIES_CLAIM_REWARD_BEGIN", bountyId };
              DispatcherDefault.dispatch(obj4);
              c5 = 1;
              c6 = 2;
              c7 = 1;
              const obj5 = { value: SessionHeartbeatScheduler.getSession(), done: false };
              return obj5;
            }
          }
        } else if (1 === tmp7) {
          c5 = 0;
          closure_130_7 = closure_4;
          const tmp32 = new closure_131_1(closure_131_2[13])(closure_130_7);
          closure_130_6 = tmp32;
          const obj6 = { type: "BOUNTIES_CLAIM_REWARD_FAILURE", bountyId: closure_130_0, error: closure_130_6 };
          closure_131_1(closure_131_2[9]).dispatch(obj6);
          throw closure_130_6;
        } else if (2 === tmp7) {
          if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 0;
            c7 = 3;
            const obj8 = { value, done: true };
            return obj8;
          } else {
            closure_130_2 = value;
            orRefreshAdSession = closure_131_0(closure_131_2[15]).getOrRefreshAdSession();
            const obj15 = closure_131_0(closure_131_2[15]);
            adMetadataSealed = closure_131_0(closure_131_2[20]).getAdMetadataSealed(closure_130_1, closure_130_0);
            const obj16 = closure_131_0(closure_131_2[20]);
            adTrafficMetadataSealed = closure_131_0(closure_131_2[20]).getAdTrafficMetadataSealed(
              closure_130_1,
              undefined,
              closure_130_0,
            );
            const HTTP = closure_131_0(closure_131_2[16]).HTTP;
            const request = {
              url: closure_131_10.QUESTS_CREATIVES_CLAIM_REWARD(closure_130_0),
              body: null,
              rejectWithError: false,
            };
            let tmp15 = null;
            if (null != adMetadataSealed) {
              tmp15 = adMetadataSealed;
            }
            const obj10 = {
              decision_metadata_sealed: tmp15,
              traffic_metadata_sealed: null,
              client_ad_session_id: null,
              client_heartbeat_session_id: null,
            };
            let tmp18 = null;
            if (null != adTrafficMetadataSealed) {
              tmp18 = adTrafficMetadataSealed;
            }
            obj10.traffic_metadata_sealed = tmp18;
            obj10.client_ad_session_id = orRefreshAdSession.uuid;
            let uuid;
            if (closure_130_2 != null) {
              uuid = closure_130_2.uuid;
            }
            obj10.client_heartbeat_session_id = uuid;
            request.body = obj10;
            c6 = 3;
            c7 = 1;
            const obj12 = { value: HTTP.post(request), done: false };
            return obj12;
          }
        } else if (arg0 === 1) {
          c7 = 3;
          throw value;
        } else if (arg0 !== 2) {
          const obj13 = { type: "BOUNTIES_CLAIM_REWARD_SUCCESS", bountyId: closure_130_0 };
          closure_131_1(closure_131_2[9]).dispatch(obj13);
          c5 = 0;
          const obj = closure_131_1(closure_131_2[9]);
        }
        c5 = 0;
        c7 = 3;
        const obj14 = { value, done: true };
        return obj14;
      } catch (tmp45) {
        closure_4 = tmp45;
        if (tmp4 === c5) {
          c7 = tmp2;
          throw tmp45;
        } else {
          c6 = tmp;
        }
      }
    }
  })();
};
let closure_19 = async function _dismissAdContent(arg0) {
  if (c7 === 2) {
    c7 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp10 === 3) {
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
      c7 = 2;
      if (0 === c6) {
        if (arg0 === 1) {
          c7 = 3;
          throw value;
        } else if (arg0 === 2) {
          c7 = 3;
          const obj4 = { value, done: true };
          return obj4;
        } else {
          closure_3 = tmp4;
          closure_2 = tmp8;
          closure_130_0 = closure_1;
          closure_130_1 = undefined;
          closure_130_2 = undefined;
          closure_130_3 = undefined;
          closure_130_4 = undefined;
          closure_130_5 = undefined;
          closure_130_6 = undefined;
          const adCreativeId = _require.adCreativeId;
          closure_130_1 = adCreativeId;
          const adCreativeType = _require.adCreativeType;
          closure_130_2 = adCreativeType;
          if (obj20.isDismissible(closure_1)) {
            if (!dismissingContent.isDismissingContent(adCreativeId)) {
              const obj6 = { type: "AD_CONTENT_DISMISS_BEGIN", adCreativeType, adCreativeId };
              DispatcherDefault.dispatch(obj6);
              closure_130_4 = false;
              c5 = 1;
              const adMetadataSealed = QuestDataUtils.getAdMetadataSealed(closure_1, adCreativeId);
              const adTrafficMetadataSealed = QuestDataUtils.getAdTrafficMetadataSealed(
                closure_1,
                undefined,
                adCreativeId,
              );
              const questPlacementFromQuestContent = QuestDataUtils.getQuestPlacementFromQuestContent(closure_1);
              let tmp57 = null;
              if (null != adMetadataSealed) {
                tmp57 = adMetadataSealed;
              }
              const obj8 = {
                decision_metadata_sealed: tmp57,
                traffic_metadata_sealed: null,
                placement: null,
                ad_creative_type: null,
              };
              let tmp58 = null;
              if (null != adTrafficMetadataSealed) {
                tmp58 = adTrafficMetadataSealed;
              }
              obj8.traffic_metadata_sealed = tmp58;
              let tmp59 = null;
              if (null != questPlacementFromQuestContent) {
                tmp59 = questPlacementFromQuestContent;
              }
              obj8.placement = tmp59;
              obj8.ad_creative_type = adCreativeType;
              closure_130_5 = obj8;
              const obj12 = { decisionData: {}, metadataSealed: null, trafficMetadataSealed: null };
              closure_130_3 = obj12;
              c5 = 2;
              const adDecisionData = QuestDataUtils.getAdDecisionData(adCreativeId, closure_1);
              const obj15 = {};
              const merged = Object.assign(adDecisionData);
              obj12.decisionData = obj15;
              if (adDecisionData !== React5) {
                ({
                  decision_metadata_sealed: obj13.metadataSealed,
                  traffic_metadata_sealed: obj13.trafficMetadataSealed,
                } = obj8);
              }
              c5 = 1;
              const HTTP = closure_131_0(closure_131_2[16]).HTTP;
              const request = {
                url: closure_131_10.QUESTS_CREATIVES_DISMISS(closure_130_1),
                body: closure_130_5,
                rejectWithError: false,
              };
              HTTP.post(request);
              c6 = 3;
              c7 = 1;
            }
          }
          c7 = 3;
          c5 = 4;
          const obj = { ad_content_id: closure_130_1, content_id: closure_130_0 };
          closure_131_12.error("Failed to dismiss ad content", closure_130_6, obj);
          c5 = 0;
          obj20 = QuestDataUtils;
        }
      } else if (1 !== tmp11) {
        if (2 === tmp11) {
          c5 = 1;
        } else if (3 === tmp11) {
          if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 0;
            c7 = 3;
            const obj16 = { value, done: true };
            return obj16;
          } else {
            closure_130_4 = true;
            const obj17 = { type: "AD_CONTENT_DISMISS_SUCCESS", adCreativeId: closure_130_1 };
            closure_131_1(closure_131_2[9]).dispatch(obj17);
            c5 = 0;
            const obj2 = closure_131_1(closure_131_2[9]);
          }
        } else if (4 !== tmp11) {
          c5 = 0;
        }
      }
      c5 = 0;
      closure_130_7 = closure_4;
      const tmp34 = new closure_131_1(closure_131_2[13])(closure_130_7);
      closure_130_6 = tmp34;
      const obj18 = { type: "AD_CONTENT_DISMISS_FAILURE", adCreativeId: closure_130_1, error: closure_130_6 };
      closure_131_1(closure_131_2[9]).dispatch(obj18);
      if (!closure_130_4) {
        if (null != closure_130_3) {
          c5 = 3;
          const obj19 = closure_131_0(closure_131_2[21]);
          obj19.createDismissContentFailureReporter(
            closure_130_1,
            closure_130_2,
            closure_130_0,
            closure_130_3,
          )(closure_130_6);
          c5 = 0;
        }
      }
      const obj5 = closure_131_1(closure_131_2[9]);
    } catch (tmp75) {
      closure_4 = tmp75;
      if (tmp5 === c5) {
        c7 = tmp3;
        throw tmp75;
      } else if (tmp2 === tmp77) {
        c6 = tmp2;
      } else if (tmp === tmp77) {
        c6 = tmp;
      } else if (tmp3 === tmp77) {
        c6 = tmp7;
      } else {
        c6 = tmp6;
      }
    }
  }
};
let closure_20 = async function _resetCreativePreviewDeliveryState(arg0) {
  closure_0 = arg0;
  c4 = 0;
  c5 = 0;
  return (async (arg0, value) => {
    if (c5 === 2) {
      c5 = 3;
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
            closure_3 = tmp2;
            closure_2 = tmp5;
            closure_130_0 = closure_0;
            let tmp12;
            const HTTP = HTTPUtils.HTTP;
            const request = {
              url: Endpoints.ADS_CREATIVES_PREVIEW_DELIVERY_STATE(closure_0),
              query: null,
              rejectWithError: false,
            };
            if (null != placement) {
              const obj4 = { placement };
              tmp12 = obj4;
            }
            request.query = tmp12;
            c4 = 1;
            c5 = 1;
            const obj5 = { value: HTTP.del(request), done: false };
            return obj5;
          }
        } else if (arg0 === 1) {
          c5 = 3;
          throw value;
        } else if (arg0 === 2) {
          c5 = 3;
          const obj6 = { value, done: true };
          return obj6;
        } else {
          const obj7 = { type: "ADS_CREATIVE_PREVIEW_DELIVERY_STATE_RESET", adCreativeId: closure_130_0 };
          closure_131_1(closure_131_2[9]).dispatch(obj7);
          c5 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        }
      } catch (tmp13) {
        c5 = tmp;
        throw tmp13;
      }
    }
  })();
};
let closure_21 = async function _resetPreviewDeliveryStateLookback() {
  c2 = 0;
  c3 = 0;
  return (async (arg0) => {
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
        if (0 === c2) {
          if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            closure_1 = tmp2;
            const HTTP = HTTPUtils.HTTP;
            const request = {
              url: constants.ADS_CREATIVES_PREVIEW_DELIVERY_STATE_LOOKBACK,
              query: null,
              rejectWithError: false,
            };
            const obj4 = { lookback_minutes };
            request.query = obj4;
            c2 = 1;
            c3 = 1;
            const obj5 = { value: HTTP.del(request), done: false };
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
          closure_129_1(closure_129_2[9]).dispatch({ type: "ADS_PREVIEW_DELIVERY_STATE_LOOKBACK_RESET" });
          c3 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        }
      } catch (tmp14) {
        c3 = tmp;
        throw tmp14;
      }
    }
  })();
};
const QuestConstants = fn(6106);
({ EMPTY_AD_DECISION_DATA: closure_8, QuestsExperimentLocations: closure_9 } = QuestConstants);
const Endpoints = fn(1071).Endpoints;
let closure_11 = 15 * DurationsDefault.Millis.SECOND;
let closure_12 = new LoggerDefault("BountyActionCreators");
const size = fn(2);
let result = size.fileFinishedImporting("modules/quests/BountyActionCreators.tsx");

export function fetchQuestHomeBounties() {
  const self = this;
  const apply = closure_15.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function fetchBountyPreview() {
  const self = this;
  const apply = closure_16.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function fetchQuestBarCreativePreview() {
  const self = this;
  const apply = closure_17.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function setBountyVideoProgress(bountyId, arg1) {
  if (null != obj.getCurrentAdSession()) {
    const orRefreshAdSession = SessionAdGenerator.getOrRefreshAdSession(true);
    const tmpResult = SessionAdGenerator;
    const obj2 = {
      type: "BOUNTIES_VIDEO_PROGRESS_UPDATE",
      bountyId,
      timestampSec: null,
      maxTimestampSec: null,
      duration: null,
    };
    ({ timestampSec: obj4.timestampSec, maxTimestampSec: obj4.maxTimestampSec, duration: obj4.duration } = arg1);
    DispatcherDefault.dispatch(obj2);
  }
  obj = SessionAdGenerator;
}
export function claimBountyReward() {
  const self = this;
  const apply = closure_18.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function dismissAdContent() {
  const self = this;
  const apply = closure_19.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function resetCreativePreviewDeliveryState() {
  const self = this;
  const apply = closure_20.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function resetPreviewDeliveryStateLookback() {
  const self = this;
  const apply = closure_21.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
