// discord_app/modules/parent_tools/FamilyCenterActionCreators.tsx
import DispatcherDefault from "../../Dispatcher.tsx";
import SafetyToastsActionCreatorsDefault from "../safety_common/SafetyToastsActionCreators.native.tsx";
import asyncGeneratorStep from "../../../_runtime/00005_asyncGeneratorStep.js";
import FamilyCenterControlledSettingsStore from "FamilyCenterControlledSettingsStore.tsx";

const require = globalThis.__r;

const require = fn;
function maybeFetchCollectiblesForInvoices() {
  const self = this;
  const apply = closure_10.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_10 = async function _maybeFetchCollectiblesForInvoices(arg0) {
  if (c1 === 2) {
    c1 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp3 === 3) {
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
      c1 = 2;
      if (0 === c2) {
        if (arg0 === 1) {
          c1 = 3;
          throw value;
        } else if (arg0 === 2) {
          c1 = 3;
          const obj3 = { value, done: true };
          return obj3;
        } else {
          const _Set = Set;
          set = new Set();
          const item = set.forEach((invoice_items) => {
            const primaryInvoiceItem = set(8421).getPrimaryInvoiceItem(invoice_items.invoice_items);
            let sku_id;
            if (primaryInvoiceItem != null) {
              sku_id = primaryInvoiceItem.sku_id;
            }
            if (null != sku_id) {
              set.add(sku_id);
            }
            const obj = set(8421);
          });
          const _Array = Array;
          c2 = 1;
          c1 = 1;
          const obj4 = {
            value: Promise.all(Array.from(set).map((item) => set(8424).maybeFetchCollectiblesProduct(item))),
            done: false,
          };
          return obj4;
        }
      } else if (arg0 === 1) {
        c1 = 3;
        throw value;
      } else if (arg0 === 2) {
        c1 = 3;
        let obj = { value, done: true };
        return obj;
      } else {
        c1 = 3;
        return { value: "IconComponent", done: "IconComponent" };
      }
    } catch (tmp5) {
      c1 = tmp;
      throw tmp5;
    }
  }
};
function maybeFetchCollectiblesForGifts() {
  const self = this;
  const apply = closure_12.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_12 = async function _maybeFetchCollectiblesForGifts(arg0) {
  if (c1 === 2) {
    c1 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp3 === 3) {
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
      c1 = 2;
      if (0 === c2) {
        if (arg0 === 1) {
          c1 = 3;
          throw value;
        } else if (arg0 === 2) {
          c1 = 3;
          const obj3 = { value, done: true };
          return obj3;
        } else {
          const _Set = Set;
          set = new Set();
          const item = _require.forEach((sku_id) => {
            if (null != sku_id.sku_id) {
              set.add(sku_id.sku_id);
            }
          });
          const _Array = Array;
          c2 = 1;
          c1 = 1;
          const obj4 = {
            value: Promise.all(Array.from(set).map((item) => set(closure_1_2[6]).maybeFetchCollectiblesProduct(item))),
            done: false,
          };
          return obj4;
        }
      } else if (arg0 === 1) {
        c1 = 3;
        throw value;
      } else if (arg0 === 2) {
        c1 = 3;
        const obj = { value, done: true };
        return obj;
      } else {
        c1 = 3;
        return { value: "IconComponent", done: "IconComponent" };
      }
    } catch (tmp5) {
      c1 = tmp;
      throw tmp5;
    }
  }
};
function showTeenSettingsLoadErrorToast() {
  SafetyToastsActionCreatorsDefault.showFailedToast(SafetyToastType.FAMILY_CENTER_TEEN_SETTINGS_LOAD_ERROR);
}
let closure_16 = async function _requestTeenSettingsAndConsents(arg0) {
  closure_2 = tmp3;
  closure_129_0 = closure_0;
  const HTTP = require("HTTPUtils").HTTP;
  await HTTP.get({
    url: closure_2_7.FAMILY_CENTER_TEEN_SETTINGS_AND_CONSENTS(closure_0),
    rejectWithError: require("HTTPUtils").rejectWithMigratedError(),
  });
  if (1 === tmp7) {
    c3 = 0;
    closure_129_4 = closure_130_14.get(closure_129_0);
    if (null != closure_129_4) {
      if (closure_129_4.size > 0) {
        const item = closure_129_4.forEach((fn) => fn());
      }
      c5 = 3;
    }
    closure_130_15();
  } else if (arg0 === 1) {
    c5 = 3;
    throw value;
  } else if (arg0 !== 2) {
    const body = value.body;
    const settings = body.settings;
    const consents = body.consents;
    closure_130_1(closure_130_2[9]).dispatch({
      type: "FAMILY_CENTER_TEEN_SETTINGS_AND_CONSENTS_FETCH_SUCCESS",
      userId: closure_129_0,
      settings,
      consents,
    });
    c3 = 0;
    closure_130_1(closure_130_2[9]);
  }
  return value;
};
let closure_17 = async function _updateLinkForUserId() {
  c3 = 0;
  c2 = 0;
  return (async (arg0, value) => {
    if (c2 === 2) {
      c2 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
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
        c2 = 2;
        if (0 === c3) {
          if (arg0 === 1) {
            c2 = 3;
            throw value;
          } else if (arg0 === 2) {
            c2 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            const HTTP = require("HTTPUtils").HTTP;
            const request = { url: constants.FAMILY_CENTER_LINKED_USERS, body: null, rejectWithError: null };
            const obj4 = { linked_user_id, link_status };
            request.body = obj4;
            request.rejectWithError = require("HTTPUtils").rejectWithMigratedError();
            const obj7 = require("HTTPUtils");
            c3 = 1;
            c2 = 1;
            const obj5 = {
              value: HTTP.patch(request).then((body) => {
                body = body.body;
                link_status(closure_1_2[9]).dispatch({
                  type: "FAMILY_CENTER_REQUEST_LINK_UPDATE_SUCCESS",
                  linkedUsers: body,
                });
                return body;
              }),
              done: false,
            };
            return obj5;
          }
        } else if (arg0 === 1) {
          c2 = 3;
          throw value;
        } else if (arg0 === 2) {
          c2 = 3;
          const obj = { value, done: true };
          return obj;
        } else {
          c2 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        }
      } catch (tmp5) {
        c2 = tmp;
        throw tmp5;
      }
    }
  })();
};
let closure_18 = async function _removeLinkForUserId() {
  c2 = 0;
  c1 = 0;
  return (async (arg0) => {
    if (c1 === 2) {
      c1 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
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
        c1 = 2;
        if (0 === c2) {
          if (arg0 === 1) {
            c1 = 3;
            throw value;
          } else if (arg0 === 2) {
            c1 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            const HTTP = require("HTTPUtils").HTTP;
            const request = { url: constants.FAMILY_CENTER_LINKED_USERS, body: null, rejectWithError: null };
            const obj4 = { linked_user_id };
            request.body = obj4;
            request.rejectWithError = require("HTTPUtils").rejectWithMigratedError();
            const obj7 = require("HTTPUtils");
            c2 = 1;
            c1 = 1;
            const obj5 = {
              value: HTTP.del(request).then((body) => {
                body = body.body;
                c1(c2[9]).dispatch({
                  type: "FAMILY_CENTER_REQUEST_LINK_REMOVE_SUCCESS",
                  linkedUsers: body,
                  deletedUserId,
                });
                return body;
              }),
              done: false,
            };
            return obj5;
          }
        } else if (arg0 === 1) {
          c1 = 3;
          throw value;
        } else if (arg0 === 2) {
          c1 = 3;
          const obj = { value, done: true };
          return obj;
        } else {
          c1 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        }
      } catch (tmp5) {
        c1 = tmp;
        throw tmp5;
      }
    }
  })();
};
let closure_19 = async function _getLinkCodeForCurrentUser() {
  if (c0 === 2) {
    c0 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp3 === 3) {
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
      c0 = 2;
      if (0 === c1) {
        if (arg0 === 1) {
          c0 = 3;
          throw value;
        } else if (arg0 === 2) {
          c0 = 3;
          const obj3 = { value, done: true };
          return obj3;
        } else {
          const HTTP = require("HTTPUtils").HTTP;
          const obj4 = {
            url: constants.FAMILY_CENTER_LINK_CODE,
            rejectWithError: require("HTTPUtils").rejectWithMigratedError(),
          };
          value = HTTP.get(obj4);
          c1 = 1;
          c0 = 1;
          const obj5 = {
            value: value.then((body) => {
              body = body.body;
              const link_code = body.link_code;
              closure_1_1(closure_1_2[9]).dispatch({
                type: "FAMILY_CENTER_LINK_CODE_FETCH_SUCCESS",
                linkCode: link_code,
                expiresAt: body.expires_at,
              });
              return link_code;
            }),
            done: false,
          };
          return obj5;
        }
      } else if (arg0 === 1) {
        c0 = 3;
        throw value;
      } else if (arg0 === 2) {
        c0 = 3;
        const obj = { value, done: true };
        return obj;
      } else {
        c0 = 3;
        return { value: "IconComponent", done: "IconComponent" };
      }
    } catch (tmp5) {
      c0 = tmp;
      throw tmp5;
    }
  }
};
let closure_20 = async function _shareIarWithParents() {
  if (c0 === 2) {
    c0 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp3 === 3) {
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
      c0 = 2;
      if (0 === c1) {
        if (arg0 === 1) {
          c0 = 3;
          throw value;
        } else if (arg0 === 2) {
          c0 = 3;
          const obj3 = { value, done: true };
          return obj3;
        } else {
          const HTTP = require("HTTPUtils").HTTP;
          const obj4 = { url: constants.FAMILY_CENTER_SHARE_IAR_WITH_PARENTS, rejectWithError: true };
          c1 = 1;
          c0 = 1;
          const obj5 = { value: HTTP.post(obj4), done: false };
          return obj5;
        }
      } else if (arg0 === 1) {
        c0 = 3;
        throw value;
      } else if (arg0 === 2) {
        c0 = 3;
        const obj = { value, done: true };
        return obj;
      } else {
        c0 = 3;
        return { value: "IconComponent", done: "IconComponent" };
      }
    } catch (tmp8) {
      c0 = tmp;
      throw tmp8;
    }
  }
};
const FamilyCenterAction = fn(8420).FamilyCenterAction;
const Constants = fn(1071);
({ AnalyticEvents: closure_6, Endpoints: metroImportDefault } = Constants);
const SafetyToastType = fn(8082).SafetyToastType;
const map = new Map();
const map1 = new Map();
const size = fn(2);
let result = size.fileFinishedImporting("modules/parent_tools/FamilyCenterActionCreators.tsx");

export default {
  initialPageLoad(arg0) {
    let obj = arg0;
    if (arg0 === undefined) {
      obj = {};
    }
    let flag = obj.showLoading;
    if (flag === undefined) {
      flag = true;
    }
    return (async () => {
      if (c17 === 2) {
        c17 = 3;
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
          c17 = 2;
          if (0 === c16) {
            if (arg0 === 1) {
              c17 = 3;
              throw value;
            } else if (arg0 === 2) {
              c17 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              closure_14 = tmp3;
              closure_13 = tmp7;
              closure_141_0 = undefined;
              let body;
              let teen_audit_log;
              let linked_users;
              let users2;
              let age_group;
              closure_141_6 = undefined;
              if (flag) {
                actions(users[9]).dispatch({ type: "FAMILY_CENTER_FETCH_START" });
                const obj13 = actions(users[9]);
              }
              c15 = 1;
              const HTTP = totals(users[8]).HTTP;
              const obj5 = {
                url: totalSpendCurrency.FAMILY_CENTER_TEEN_ACTIVITY_ME,
                rejectWithError: totals(users[8]).rejectWithMigratedError(),
              };
              c16 = 2;
              c17 = 1;
              const obj7 = { value: HTTP.get(obj5), done: false };
              return obj7;
            }
          } else if (1 === tmp7) {
            c15 = 0;
            actions(users[9]).dispatch({ type: "FAMILY_CENTER_INITIAL_LOAD_FAILURE" });
            c17 = 3;
            return { value: null, done: true };
          } else {
            if (2 === tmp7) {
              if (arg0 === 1) {
                c17 = 3;
                throw value;
              } else if (arg0 === 2) {
                c15 = 0;
                c17 = 3;
                const obj8 = { value, done: true };
                return obj8;
              } else {
                closure_141_0 = value;
                c15 = 0;
                body = closure_141_0.body;
                teen_audit_log = body.teen_audit_log;
                linked_users = body.linked_users;
                users2 = body.users;
                age_group = body.age_group;
                let teen_user_id;
                if (teen_audit_log != null) {
                  teen_user_id = teen_audit_log.teen_user_id;
                }
                const obj9 = {
                  teenId: teen_user_id,
                  rangeStartId: null,
                  totals: null,
                  actions: null,
                  users: null,
                  guilds: null,
                  topUserActivities: null,
                  topGuildActivities: null,
                  totalSpendAmount: null,
                  totalSpendCurrency: null,
                  spendingLimit: null,
                  monthlyPurchases: null,
                  subscriptionPurchasesAllowed: null,
                  invoices: null,
                  gifts: null,
                };
                let range_start_id;
                if (teen_audit_log != null) {
                  range_start_id = teen_audit_log.range_start_id;
                }
                obj9.rangeStartId = range_start_id;
                totals = undefined;
                if (teen_audit_log != null) {
                  totals = teen_audit_log.totals;
                }
                if (totals == null) {
                  totals = {};
                }
                obj9.totals = totals;
                actions = undefined;
                if (teen_audit_log != null) {
                  actions = teen_audit_log.actions;
                }
                if (actions == null) {
                  actions = [];
                }
                obj9.actions = actions;
                users = undefined;
                if (teen_audit_log != null) {
                  users = teen_audit_log.users;
                }
                if (users == null) {
                  users = [];
                }
                obj9.users = users;
                let guilds;
                if (teen_audit_log != null) {
                  guilds = teen_audit_log.guilds;
                }
                if (guilds == null) {
                  guilds = [];
                }
                obj9.guilds = guilds;
                let top_user_activities;
                if (teen_audit_log != null) {
                  top_user_activities = teen_audit_log.top_user_activities;
                }
                let topUserActivities = top_user_activities;
                if (top_user_activities == null) {
                  topUserActivities = [];
                }
                obj9.topUserActivities = topUserActivities;
                let top_guild_activities;
                if (teen_audit_log != null) {
                  top_guild_activities = teen_audit_log.top_guild_activities;
                }
                let topGuildActivities = top_guild_activities;
                if (top_guild_activities == null) {
                  topGuildActivities = [];
                }
                obj9.topGuildActivities = topGuildActivities;
                let amount;
                if (teen_audit_log != null) {
                  const total_spend = teen_audit_log.total_spend;
                  if (total_spend != null) {
                    amount = total_spend.amount;
                  }
                }
                let totalSpendAmount = amount;
                if (amount == null) {
                  totalSpendAmount = null;
                }
                obj9.totalSpendAmount = totalSpendAmount;
                let currency;
                if (teen_audit_log != null) {
                  const total_spend2 = teen_audit_log.total_spend;
                  if (total_spend2 != null) {
                    currency = total_spend2.currency;
                  }
                }
                totalSpendCurrency = currency;
                if (currency == null) {
                  totalSpendCurrency = null;
                }
                obj9.totalSpendCurrency = totalSpendCurrency;
                const spending_limit = body.spending_limit;
                let spendingLimit = spending_limit;
                if (spending_limit == null) {
                  spendingLimit = null;
                }
                obj9.spendingLimit = spendingLimit;
                const monthly_purchases = body.monthly_purchases;
                let monthlyPurchases = monthly_purchases;
                if (monthly_purchases == null) {
                  monthlyPurchases = null;
                }
                obj9.monthlyPurchases = monthlyPurchases;
                const subscription_purchases_allowed = body.subscription_purchases_allowed;
                let subscriptionPurchasesAllowed = subscription_purchases_allowed;
                if (subscription_purchases_allowed == null) {
                  subscriptionPurchasesAllowed = null;
                }
                obj9.subscriptionPurchasesAllowed = subscriptionPurchasesAllowed;
                let invoices;
                if (teen_audit_log != null) {
                  invoices = teen_audit_log.invoices;
                }
                if (invoices == null) {
                  invoices = [];
                }
                obj9.invoices = invoices;
                let gifts;
                if (teen_audit_log != null) {
                  gifts = teen_audit_log.gifts;
                }
                if (gifts == null) {
                  gifts = [];
                }
                obj9.gifts = gifts;
                closure_141_6 = obj9;
                let tmp52 = null != closure_141_6.invoices;
                if (tmp52) {
                  tmp52 = closure_141_6.invoices.length > 0;
                }
                if (tmp52) {
                  c16 = 3;
                  c17 = 1;
                  const obj10 = { value: monthlyPurchases(closure_141_6.invoices), done: false };
                  return obj10;
                }
              }
            } else {
              if (3 === tmp7) {
                if (arg0 === 1) {
                  c17 = 3;
                  throw value;
                } else if (arg0 === 2) {
                  c17 = 3;
                  const obj11 = { value, done: true };
                  return obj11;
                }
              } else if (arg0 === 1) {
                c17 = 3;
                throw value;
              } else if (arg0 === 2) {
                c17 = 3;
                const obj = { value, done: true };
                return obj;
              }
              const obj14 = {
                type: "FAMILY_CENTER_INITIAL_LOAD",
                familyCenterTeenActivity: closure_141_6,
                linkedUsers: linked_users,
                users: users2,
                ageGroup: age_group,
              };
              actions(users[9]).dispatch(obj14);
              let tmp70 = null != body.restricted_schedule;
              if (tmp70) {
                tmp70 = null != closure_141_6.teenId;
              }
              if (tmp70) {
                const obj16 = {
                  type: "USER_RESTRICTED_SCHEDULE_UPDATE",
                  userId: closure_141_6.teenId,
                  restrictedSchedule: body.restricted_schedule,
                };
                actions(users[9]).dispatch(obj16);
                const obj6 = actions(users[9]);
              }
              c17 = 3;
              const obj17 = { value: closure_141_6, done: true };
              return obj17;
            }
            let tmp57 = null != closure_141_6.gifts;
            if (tmp57) {
              tmp57 = closure_141_6.gifts.length > 0;
            }
            if (tmp57) {
              c16 = 4;
              c17 = 1;
              const obj18 = { value: invoices(closure_141_6.gifts), done: false };
              return obj18;
            }
          }
        } catch (tmp100) {
          if (tmp4 === c15) {
            c17 = tmp2;
            throw tmp100;
          } else {
            c16 = tmp;
          }
        }
      }
    })();
  },
  fetchLinkedUsers() {
    return (async () => {
      closure_1 = tmp2;
      closure_0 = tmp5;
      const HTTP = require("HTTPUtils").HTTP;
      await HTTP.get({
        url: constants.FAMILY_CENTER_LINKED_USERS,
        rejectWithError: require("HTTPUtils").rejectWithMigratedError(),
      });
      const body = value.body;
      closure_128_1 = { linkedUsers: body.linked_users, users: body.users };
      const merged = Object.assign(closure_128_1);
      closure_129_1(closure_129_2[9]).dispatch({ type: "FAMILY_CENTER_LINKED_USERS_FETCH_SUCCESS" });
      return closure_128_1;
    })();
  },
  getConnectionPrerequisites(arg0, arg1) {
    closure_0 = arg0;
    closure_1 = arg1;
    return (async () => {
      const HTTP = teen_id(dependencyMap[8]).HTTP;
      const request = {
        url: constants.FAMILY_CENTER_CONNECTION_PREREQUISITES,
        query: { teen_id, link_code },
        rejectWithError: true,
      };
      await HTTP.get(request);
      return value.body;
    })();
  },
  setPendingConnection(match, match2) {
    DispatcherDefault.dispatch({ type: "FAMILY_CENTER_PENDING_CONNECTION_SET", teenId: match, linkCode: match2 });
  },
  clearPendingConnection() {
    DispatcherDefault.dispatch({ type: "FAMILY_CENTER_PENDING_CONNECTION_CLEAR" });
  },
  requestLink(userId, linkCode) {
    closure_0 = userId;
    closure_1 = linkCode;
    return (async () => {
      const code = tmp2;
      const recipient_id = tmp5;
      const HTTP = recipient_id(1288).HTTP;
      const request = {
        url: constants.FAMILY_CENTER_LINKED_USERS,
        body: { recipient_id, code },
        rejectWithError: recipient_id(1288).rejectWithMigratedError(),
      };
      await HTTP.post(request);
      const body = value.body;
      closure_128_1 = { linkedUsers: body.linked_users, users: body.users };
      const merged = Object.assign(closure_128_1);
      code(572).dispatch({ type: "FAMILY_CENTER_REQUEST_LINK_SUCCESS" });
      return closure_128_1;
    })();
  },
  fetchTeenActivity(arg0) {
    closure_0 = arg0;
    return (async () => {
      if (c14 === 2) {
        c14 = 3;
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
          c14 = 2;
          if (0 === c13) {
            if (arg0 === 1) {
              c14 = 3;
              throw value;
            } else if (arg0 === 2) {
              c14 = 3;
              const obj4 = { value, done: true };
              return obj4;
            } else {
              closure_10 = tmp3;
              closure_9 = tmp7;
              closure_137_0 = undefined;
              let body;
              let teen_audit_log;
              closure_137_3 = undefined;
              topGuildActivities(totalSpendAmount[9]).dispatch({ type: "FAMILY_CENTER_FETCH_START" });
              c12 = 1;
              const result = invoices.FAMILY_CENTER_TEEN_ACTIVITY(topUserActivities);
              const HTTP = topUserActivities(totalSpendAmount[8]).HTTP;
              const obj6 = { url: result, rejectWithError: null };
              const obj16 = topGuildActivities(totalSpendAmount[9]);
              obj6.rejectWithError = topUserActivities(totalSpendAmount[8]).rejectWithMigratedError();
              c13 = 2;
              c14 = 1;
              const obj7 = { value: HTTP.get(obj6), done: false };
              return obj7;
            }
          } else if (1 === tmp7) {
            c12 = 0;
            closure_137_4 = tmp72;
            topGuildActivities(totalSpendAmount[9]).dispatch({ type: "FAMILY_CENTER_TEEN_ACTIVITY_FETCH_FAILURE" });
            throw closure_137_4;
          } else {
            if (2 === tmp7) {
              if (arg0 === 1) {
                c14 = 3;
                throw value;
              } else if (arg0 === 2) {
                c12 = 0;
                c14 = 3;
                const obj8 = { value, done: true };
                return obj8;
              } else {
                closure_137_0 = value;
                c12 = 0;
                body = closure_137_0.body;
                teen_audit_log = body.teen_audit_log;
                const obj9 = {
                  teenId: teen_audit_log.teen_user_id,
                  rangeStartId: teen_audit_log.range_start_id,
                  totals: teen_audit_log.totals,
                  actions: teen_audit_log.actions,
                  users: teen_audit_log.users,
                  guilds: teen_audit_log.guilds,
                  topUserActivities: null,
                  topGuildActivities: null,
                  totalSpendAmount: null,
                  totalSpendCurrency: null,
                  spendingLimit: null,
                  monthlyPurchases: null,
                  subscriptionPurchasesAllowed: null,
                  invoices: null,
                  gifts: null,
                };
                const top_user_activities = teen_audit_log.top_user_activities;
                topUserActivities = top_user_activities;
                if (top_user_activities == null) {
                  topUserActivities = [];
                }
                obj9.topUserActivities = topUserActivities;
                const top_guild_activities = teen_audit_log.top_guild_activities;
                topGuildActivities = top_guild_activities;
                if (top_guild_activities == null) {
                  topGuildActivities = [];
                }
                obj9.topGuildActivities = topGuildActivities;
                let amount;
                if (teen_audit_log != null) {
                  const total_spend = teen_audit_log.total_spend;
                  if (total_spend != null) {
                    amount = total_spend.amount;
                  }
                }
                totalSpendAmount = amount;
                if (amount == null) {
                  totalSpendAmount = null;
                }
                obj9.totalSpendAmount = totalSpendAmount;
                let currency;
                if (teen_audit_log != null) {
                  const total_spend2 = teen_audit_log.total_spend;
                  if (total_spend2 != null) {
                    currency = total_spend2.currency;
                  }
                }
                let totalSpendCurrency = currency;
                if (currency == null) {
                  totalSpendCurrency = null;
                }
                obj9.totalSpendCurrency = totalSpendCurrency;
                const spending_limit = body.spending_limit;
                let spendingLimit = spending_limit;
                if (spending_limit == null) {
                  spendingLimit = null;
                }
                obj9.spendingLimit = spendingLimit;
                const monthly_purchases = body.monthly_purchases;
                let monthlyPurchases = monthly_purchases;
                if (monthly_purchases == null) {
                  monthlyPurchases = null;
                }
                obj9.monthlyPurchases = monthlyPurchases;
                const subscription_purchases_allowed = body.subscription_purchases_allowed;
                let subscriptionPurchasesAllowed = subscription_purchases_allowed;
                if (subscription_purchases_allowed == null) {
                  subscriptionPurchasesAllowed = null;
                }
                obj9.subscriptionPurchasesAllowed = subscriptionPurchasesAllowed;
                let invoices1;
                if (teen_audit_log != null) {
                  invoices1 = teen_audit_log.invoices;
                }
                invoices = invoices1;
                if (invoices1 == null) {
                  invoices = [];
                }
                obj9.invoices = invoices;
                let gifts1;
                if (teen_audit_log != null) {
                  gifts1 = teen_audit_log.gifts;
                }
                let gifts = gifts1;
                if (gifts1 == null) {
                  gifts = [];
                }
                obj9.gifts = gifts;
                closure_137_3 = obj9;
                invoices = closure_137_3.invoices;
                if (invoices) {
                  invoices = closure_137_3.invoices.length > 0;
                }
                if (invoices) {
                  c13 = 3;
                  c14 = 1;
                  const obj10 = { value: closure_9(closure_137_3.invoices), done: false };
                  return obj10;
                }
              }
            } else {
              if (3 === tmp7) {
                if (arg0 === 1) {
                  c14 = 3;
                  throw value;
                } else if (arg0 === 2) {
                  c14 = 3;
                  const obj12 = { value, done: true };
                  return obj12;
                }
              } else if (arg0 === 1) {
                c14 = 3;
                throw value;
              } else if (arg0 === 2) {
                c14 = 3;
                const obj = { value, done: true };
                return obj;
              }
              const obj13 = {
                type: "FAMILY_CENTER_TEEN_ACTIVITY_FETCH_SUCCESS",
                familyCenterTeenActivity: closure_137_3,
              };
              topGuildActivities(totalSpendAmount[9]).dispatch(obj13);
              if (null != body.restricted_schedule) {
                const obj14 = {
                  type: "USER_RESTRICTED_SCHEDULE_UPDATE",
                  userId: closure_138_0,
                  restrictedSchedule: body.restricted_schedule,
                };
                topGuildActivities(totalSpendAmount[9]).dispatch(obj14);
                const obj5 = topGuildActivities(totalSpendAmount[9]);
              }
              c14 = 3;
              const obj15 = { value: closure_137_3, done: true };
              return obj15;
            }
            gifts = closure_137_3.gifts;
            if (gifts) {
              gifts = closure_137_3.gifts.length > 0;
            }
            if (gifts) {
              c13 = 4;
              c14 = 1;
              const obj17 = { value: tmp72(closure_137_3.gifts), done: false };
              return obj17;
            }
          }
        } catch (tmp72) {
          if (tmp4 === c12) {
            c14 = tmp2;
            throw tmp72;
          } else {
            c13 = tmp;
          }
        }
      }
    })();
  },
  fetchMoreTeenActivity(selectedTeenId, arg1, startId, event_id) {
    closure_0 = selectedTeenId;
    closure_1 = arg1;
    closure_2 = startId;
    asyncGeneratorStep = event_id;
    return (async () => {
      const HTTP = topUserActivities(totalSpendAmount[8]).HTTP;
      await HTTP.get({
        url: tmp2.FAMILY_CENTER_TEEN_ACTIVITY_MORE(topUserActivities, topGuildActivities, closure_2, closure_3),
        rejectWithError: topUserActivities(totalSpendAmount[8]).rejectWithMigratedError(),
      });
      const teen_audit_log = value.body.teen_audit_log;
      const obj8 = {
        teenId: teen_audit_log.teen_user_id,
        rangeStartId: teen_audit_log.range_start_id,
        actions: teen_audit_log.actions,
        users: teen_audit_log.users,
        guilds: teen_audit_log.guilds,
        topUserActivities: null,
        topGuildActivities: null,
        totalSpendAmount: null,
        totalSpendCurrency: null,
        invoices: null,
        gifts: null,
      };
      const top_user_activities = teen_audit_log.top_user_activities;
      topUserActivities = top_user_activities;
      if (top_user_activities == null) {
        topUserActivities = [];
      }
      obj8.topUserActivities = topUserActivities;
      const top_guild_activities = teen_audit_log.top_guild_activities;
      topGuildActivities = top_guild_activities;
      if (top_guild_activities == null) {
        topGuildActivities = [];
      }
      obj8.topGuildActivities = topGuildActivities;
      if (teen_audit_log != null) {
        const total_spend = teen_audit_log.total_spend;
        if (total_spend != null) {
          const amount = total_spend.amount;
        }
      }
      totalSpendAmount = amount;
      if (amount == null) {
        totalSpendAmount = null;
      }
      obj8.totalSpendAmount = totalSpendAmount;
      if (teen_audit_log != null) {
        const total_spend2 = teen_audit_log.total_spend;
        if (total_spend2 != null) {
          const currency = total_spend2.currency;
        }
      }
      let totalSpendCurrency = currency;
      if (currency == null) {
        totalSpendCurrency = null;
      }
      obj8.totalSpendCurrency = totalSpendCurrency;
      if (teen_audit_log != null) {
        let invoices = teen_audit_log.invoices;
      }
      if (invoices == null) {
        invoices = [];
      }
      obj8.invoices = invoices;
      if (teen_audit_log != null) {
        let gifts = teen_audit_log.gifts;
      }
      if (gifts == null) {
        gifts = [];
      }
      obj8.gifts = gifts;
      closure_134_1 = obj8;
      topGuildActivities(totalSpendAmount[10]).track(tmp5.FAMILY_CENTER_ACTION, {
        action: gifts.LoadMore,
        selected_teen_id: closure_135_0,
        action_display_type: closure_135_1,
      });
      topGuildActivities(totalSpendAmount[10]);
      topGuildActivities(totalSpendAmount[9]).dispatch({
        type: "FAMILY_CENTER_TEEN_ACTIVITY_MORE_FETCH_SUCCESS",
        familyCenterTeenActivity: closure_134_1,
      });
      return teen_audit_log;
    })();
  },
  selectTab(REQUESTS) {
    DispatcherDefault.dispatch({ type: "FAMILY_CENTER_HANDLE_TAB_SELECT", tab: REQUESTS });
  },
  fetchTeenSettingsAndConsents(id) {
    closure_0 = id;
    return (async () => {
      if (c4 === 2) {
        c4 = 3;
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
          c4 = 2;
          if (0 === c1) {
            if (arg0 === 1) {
              c4 = 3;
              throw value;
            } else if (arg0 === 2) {
              c4 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              closure_0 = tmp3;
              value = map.get(closure_0);
              if (null != value) {
                c4 = 3;
                const obj4 = { value, done: true };
                return obj4;
              } else {
                const tmp26 = (function requestTeenSettingsAndConsents() {
                  const self = this;
                  const apply = closure_1_16.apply;
                  if (typeof apply === "unknown") {
                    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
                  } else {
                    applyArgumentsResult = apply(self, arguments);
                  }
                  return applyArgumentsResult;
                })(closure_0);
                const result = map.set(closure_0, tmp26);
                c3 = 1;
                c1 = 2;
                c4 = 1;
                const obj5 = { value: tmp26, done: false };
                return obj5;
              }
            }
          } else if (1 === tmp7) {
            c3 = 0;
            map.delete(closure_128_0);
            throw closure_2;
          } else if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 0;
            map.delete(closure_128_0);
            c4 = 3;
            const obj = { value, done: true };
            return obj;
          } else {
            c3 = 0;
            map.delete(closure_128_0);
            c4 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          }
        } catch (tmp30) {
          closure_2 = tmp30;
          if (tmp4 === c3) {
            c4 = tmp2;
            throw tmp30;
          } else {
            c1 = tmp;
          }
        }
      }
    })();
  },
  onTeenSettingsLoadFailure(arg0, arg1) {
    closure_0 = arg0;
    closure_1 = arg1;
    set = map1.get(arg0);
    if (set == null) {
      const _Set = Set;
      set = new Set();
    }
    set.add(arg1);
    const result = map1.set(arg0, set);
    return () => {
      set.delete(closure_1);
      if (0 === set.size) {
        map1.delete(closure_0);
      }
    };
  },
  showTeenSettingsLoadErrorToast,
  updateTeenSettings(arg0, arg1, arg2) {
    closure_0 = arg0;
    closure_1 = arg1;
    closure_2 = arg2;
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
              let settings2;
              const protoFieldClass = tmp5(5144).getProtoFieldClass(tmp5(1198).PreloadedUserSettings, tmp2);
              settings = settings.getSettings(tmp5);
              let tmp13;
              if (settings != null) {
                tmp13 = settings[tmp2];
              }
              const tmp33Result = tmp5(5144);
              const modifiedProto = tmp33Result.createModifiedProto(
                tmp13,
                closure_2,
                protoFieldClass,
                tmp5(1198).PreloadedUserSettings,
                tmp2,
              );
              if (null != modifiedProto) {
                const HTTP = tmp5(1288).HTTP;
                const request = {
                  url: closure_1_7.FAMILY_CENTER_TEEN_SETTINGS(tmp5),
                  body: null,
                  rejectWithError: null,
                };
                const obj4 = { settings: tmp5(1236).protoToB64(tmp5(1198).PreloadedUserSettings, modifiedProto) };
                request.body = obj4;
                const tmp33Result3 = tmp5(1236);
                request.rejectWithError = tmp5(1288).rejectWithMigratedError();
                dependencyMap = 1;
                c3 = 1;
                const obj5 = { value: HTTP.patch(request), done: false };
                return obj5;
              } else {
                c3 = 3;
              }
              const obj12 = tmp5(5144);
            }
          } else if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 !== 2) {
            settings2 = value.body.settings;
            const obj6 = {
              type: "FAMILY_CENTER_TEEN_UPDATE_SETTINGS_SUCCESS",
              userId: closure_129_0,
              settings: settings2,
            };
            tmp2(572).dispatch(obj6);
            const obj = tmp2(572);
          }
          c3 = 3;
          const obj7 = { value, done: true };
          return obj7;
        } catch (tmp28) {
          c3 = tmp;
          throw tmp28;
        }
      }
    })();
  },
  updateTeenConsents(selectedTeenId, items1, items2) {
    _require = selectedTeenId;
    const HTTP = require("HTTPUtils").HTTP;
    const request = {
      url: closure_7.FAMILY_CENTER_TEEN_CONSENTS(selectedTeenId),
      body: { grant: items1, revoke: items2 },
      rejectWithError: require("HTTPUtils").rejectWithMigratedError(),
    };
    const obj = { grant: items1, revoke: items2 };
    const obj3 = require("HTTPUtils");
    return HTTP.patch(request).then((body) => {
      DispatcherDefault.dispatch({ type: "FAMILY_CENTER_TEEN_CONSENTS_UPDATE_SUCCESS", userId, consents: body.body });
    });
  },
};
export function updateLinkForUserId() {
  const self = this;
  const apply = closure_17.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function removeLinkForUserId() {
  const self = this;
  const apply = closure_18.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function getLinkCodeForCurrentUser() {
  const self = this;
  const apply = closure_19.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function shareIarWithParents() {
  const self = this;
  const apply = closure_20.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
