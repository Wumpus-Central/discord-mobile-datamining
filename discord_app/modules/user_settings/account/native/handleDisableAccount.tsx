// === Module 17187: handleDisableAccount ===

// Module 17187 (handleDisableAccount)
import TeamActionCreatorsDefault from "TeamActionCreators" /* 17188 */;
import asyncGeneratorStep from "asyncGeneratorStep" /* 5 */;
import GuildStore from "GuildStore" /* 5163 */;
import UserStore from "UserStore" /* 1391 */;

const require = fn;
let closure_6 = async function _hasOwnedTeams() {
  const id = tmp14;
  currentUser = currentUser.getCurrentUser();
  closure_128_0 = currentUser;
  if (null == currentUser) {
    return false;
  }
  let body = [];
  await TeamActionCreatorsDefault.fetchTeams();
  if (1 === tmp6) {
    c2 = 0;
    body.some((owner_user_id) => owner_user_id.owner_user_id === id.id);
    c3 = 3;
  } else if (arg0 === 1) {
    c3 = 3;
    throw value;
  } else if (arg0 !== 2) {
    body = value.body;
    c2 = 0;
  }
  return value;
};
let closure_8 = async function _showAccountRemovalAlert(arg0) {
  if (c4 === 2) {
    c4 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp4 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      const obj3 = { value, done: true };
      return obj3;
    } else {
      return { value: "JSON", done: "+95" };
    }
  } else {
    try {
      c4 = 2;
      let num2 = 0;
      if (0 === c3) {
        if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 3;
          const obj5 = { value, done: true };
          return obj5;
        } else {
          dependencyMap = tmp5;
          closure_1 = tmp2;
          closure_129_0 = closure_0;
          closure_129_1 = undefined;
          closure_129_2 = undefined;
          closure_129_3 = undefined;
          c3 = 1;
          c4 = 1;
          const obj6 = {
            value: (function hasOwnedTeams() {
                      const self = this;
                      const apply = closure_1_6.apply;
                      if (typeof apply === "unknown") {
                        let applyArgumentsResult = HermesBuiltin.applyArguments(self);
                      } else {
                        applyArgumentsResult = apply(self, arguments);
                      }
                      return applyArgumentsResult;
                    })(),
            done: false
          };
          return obj6;
        }
      } else {
        if (1 === tmp5) {
          if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            const obj7 = { value, done: true };
            return obj7;
          } else if (value) {
            const obj8 = { title: null, body: null };
            const intl3 = closure_130_0(closure_130_2[4]).intl;
            obj8.title = intl3.string(closure_130_0(closure_130_2[4]).t["Y++oNe"]);
            const intl4 = closure_130_0(closure_130_2[4]).intl;
            obj8.body = intl4.format(closure_130_0(closure_130_2[4]).t.alpAUm, { devPortalLink: "https://discord.com/developers/teams" });
            closure_130_1(closure_130_2[6]).show(obj8);
            const obj4 = closure_130_1(closure_130_2[6]);
          } else if ((function hasOwnedGuilds() {
            currentUser = currentUser.getCurrentUser();
            let someResult = null != currentUser;
            if (someResult) {
              guildsArray = guildsArray.getGuildsArray();
              someResult = guildsArray.some((ownerId) => ownerId.ownerId === currentUser.id);
            }
            return someResult;
          })()) {
            let intl = closure_130_0(closure_130_2[4]).intl;
            closure_129_1 = intl.string(closure_130_0(closure_130_2[4]).t.vJiTOL);
            let intl2 = closure_130_0(closure_130_2[4]).intl;
            closure_129_2 = intl2.string(closure_130_0(closure_130_2[4]).t.UyVVan);
            const obj9 = { title: closure_129_1, body: closure_129_2 };
            closure_130_1(closure_130_2[6]).show(obj9);
            const obj2 = closure_130_1(closure_130_2[6]);
          } else {
            if (closure_129_0) {
              let tmp9 = (function getDeleteAlertProps() {
                const intl = closure_1_0(1114).intl;
                const obj = {
                  onSubmit(password) {
                    return closure_1_0(dependencyMap[5]).disableAccount(password, true);
                  },
                  title: null,
                  placeholder: null,
                  closeOnSuccess: true
                };
                const formatted = intl.string(closure_1_0(1114).t["CIGa+7"]).toUpperCase();
                const intl2 = closure_1_0(1114).intl;
                const str = intl.string(closure_1_0(1114).t["CIGa+7"]);
                obj.title = intl2.string(closure_1_0(1114).t["8lQ2rR"]).toUpperCase();
                obj.placeholder = formatted;
                return obj;
              })();
            } else {
              tmp9 = (function getDisableAlertProps() {
                const intl = closure_1_0(1114).intl;
                const obj = {
                  onSubmit(password) {
                    return closure_1_0(dependencyMap[5]).disableAccount(password, false);
                  },
                  title: null,
                  placeholder: null,
                  closeOnSuccess: true
                };
                const formatted = intl.string(closure_1_0(1114).t["CIGa+7"]).toUpperCase();
                const intl2 = closure_1_0(1114).intl;
                const str = intl.string(closure_1_0(1114).t["CIGa+7"]);
                obj.title = intl2.string(closure_1_0(1114).t.jf5GGb).toUpperCase();
                obj.placeholder = formatted;
                return obj;
              })();
            }
            closure_129_3 = tmp9;
            num2 = closure_130_1(closure_130_2[7]);
            num2(closure_129_3);
            c3 = 2;
            c4 = 1;
          }
        } else if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 3;
          let obj = { value, done: true };
          return obj;
        }
        c4 = 3;
      }
    } catch (tmp43) {
      c4 = tmp;
      throw tmp43;
    }
  }
};
let closure_9 = async function _handleDisableAccount() {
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
      return { value: "JSON", done: "+95" };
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
          let flag = closure_0;
          if (closure_0 === undefined) {
            flag = false;
          }
          closure_129_0 = flag;
          c5 = 1;
          c6 = 1;
          return { value: "formatToPlainString", done: true };
        }
      } else {
        if (1 === tmp8) {
          if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else if (closure_130_7) {
            c6 = 3;
          } else {
            closure_130_7 = true;
            c4 = 1;
            c5 = 3;
            c6 = 1;
            const obj5 = {
              value: (function showAccountRemovalAlert() {
                          const self = this;
                          const apply = closure_1_8.apply;
                          if (typeof apply === "unknown") {
                            let applyArgumentsResult = HermesBuiltin.applyArguments(self);
                          } else {
                            applyArgumentsResult = apply(self, arguments);
                          }
                          return applyArgumentsResult;
                        })(closure_129_0),
              done: false
            };
            return obj5;
          }
        } else if (2 === tmp8) {
          c4 = 0;
          closure_130_7 = false;
          throw closure_3;
        } else if (arg0 === 1) {
          c6 = 3;
          throw value;
        } else if (arg0 !== 2) {
          c4 = 0;
          closure_130_7 = false;
        }
        c4 = 0;
        closure_130_7 = false;
        c6 = 3;
        const obj = { value, done: true };
        return obj;
      }
    } catch (tmp18) {
      closure_3 = tmp18;
      if (tmp4 === c4) {
        c6 = tmp2;
        throw tmp18;
      } else {
        c5 = tmp;
      }
    }
  }
};
let c7 = false;
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_settings/account/native/handleDisableAccount.tsx");

export default function handleDisableAccount() {
  const self = this;
  const apply = closure_9.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
};