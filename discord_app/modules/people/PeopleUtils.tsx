// discord_app/modules/people/PeopleUtils.tsx
import DispatcherDefault from "../../Dispatcher.tsx";
import UserUtilsDefault from "../../utils/UserUtils.tsx";
import RelationshipActionCreatorsDefault from "../../actions/RelationshipActionCreators.tsx";
import GameRelationshipActionCreatorsDefault from "../game_relationships/GameRelationshipActionCreators.tsx";
import AcceptFriendRequestModalActionCreators from "strangers/AcceptFriendRequestModalActionCreators.native.tsx";
import asyncGeneratorStep from "../../../_runtime/00005_asyncGeneratorStep.js";
import RelationshipStore from "../../stores/RelationshipStore.tsx";

require = fn;
function acceptFriendRequest(location) {
  ({ userId, applicationId, confirmStrangerRequest } = location);
  if (confirmStrangerRequest === undefined) {
    confirmStrangerRequest = false;
  }
  if (null != applicationId) {
    const obj2 = { userId, applicationId };
    let result = GameRelationshipActionCreatorsDefault.acceptGameFriendRequest(obj2);
  } else {
    const obj3 = { userId, confirmStrangerRequest, context: null };
    const obj5 = { location: location.location };
    obj3.context = obj5;
    result = RelationshipActionCreatorsDefault.acceptFriendRequest(obj3);
  }
  return result;
}
function acceptConfirmedFriendRequest() {
  const self = this;
  const apply = closure_8.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_8 = async function _acceptConfirmedFriendRequest(arg0) {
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
      if (0 === c2) {
        if (arg0 === 1) {
          c5 = 3;
          throw value;
        } else if (arg0 === 2) {
          c5 = 3;
          const obj3 = { value, done: true };
          return obj3;
        } else {
          closure_1 = tmp7;
          closure_129_0 = closure_0;
          c4 = 2;
          const obj4 = {};
          const merged = Object.assign(closure_0);
          obj4.confirmStrangerRequest = true;
          c2 = 3;
          c5 = 1;
          const obj5 = { value: acceptFriendRequest(obj4), done: false };
          return obj5;
        }
      } else if (1 === tmp7) {
        c4 = 0;
        const onConfirm4 = closure_129_0.onConfirm;
        if (onConfirm4 != null) {
          onConfirm4();
        }
        throw closure_3;
      } else if (2 === tmp7) {
        c4 = 0;
        const onConfirm3 = closure_129_0.onConfirm;
        if (onConfirm3 != null) {
          onConfirm3();
        }
        c5 = 3;
        return { value: "IconComponent", done: "IconComponent" };
      } else if (arg0 === 1) {
        c5 = 3;
        throw value;
      } else if (arg0 === 2) {
        c4 = 0;
        const onConfirm2 = closure_129_0.onConfirm;
        if (onConfirm2 != null) {
          onConfirm2();
        }
        c5 = 3;
        const obj = { value, done: true };
        return obj;
      } else {
        c4 = 0;
        const onConfirm = closure_129_0.onConfirm;
        if (onConfirm != null) {
          onConfirm();
        }
        const onSuccess = closure_129_0.onSuccess;
        if (onSuccess != null) {
          onSuccess();
        }
        c5 = 3;
        return { value: "IconComponent", done: "IconComponent" };
      }
    } catch (tmp25) {
      closure_3 = tmp25;
      if (tmp4 === c4) {
        c5 = tmp3;
        throw tmp25;
      } else if (tmp2 === tmp27) {
        c2 = tmp2;
      } else {
        c2 = tmp;
      }
    }
  }
};
const AbortCodes = fn(1071).AbortCodes;
const size = fn(2);
let result = size.fileFinishedImporting("modules/people/PeopleUtils.tsx");

export default {
  removeFriend(arg0) {
    ({ userId, applicationId } = arg0);
    if (null != applicationId) {
      const obj2 = { userId, applicationId };
      GameRelationshipActionCreatorsDefault.removeGameFriend(obj2);
    } else {
      const obj4 = { location: tmp };
      RelationshipActionCreatorsDefault.removeFriend(userId, obj4);
    }
  },
  cancelFriendRequest(arg0) {
    ({ userId, applicationId } = arg0);
    if (null != applicationId) {
      const obj2 = { userId, applicationId };
      let result = GameRelationshipActionCreatorsDefault.cancelGameFriendRequest(obj2);
    } else {
      const obj4 = { location: tmp };
      result = RelationshipActionCreatorsDefault.cancelFriendRequest(userId, obj4);
    }
    return result;
  },
  acceptFriendRequest,
  maybeConfirmFriendRequestAccept(userId) {
    userId = userId.userId;
    const applicationId = userId.applicationId;
    const _location = userId.location;
    const onConfirm = userId.onConfirm;
    const onSuccess = userId.onSuccess;
    ({ onCancel: AbortCodes, onFinally } = userId);
    const isStrangerResult = onSuccess.isStranger(userId);
    if (null == applicationId) {
      if (false !== isStrangerResult) {
        if (isStrangerResult) {
          let obj3 = {
            onConfirm() {
              return acceptConfirmedFriendRequest({ userId, applicationId, location: _location, onConfirm, onSuccess });
            },
            onCancel() {
              if (onCancel != null) {
                tmp();
              }
            },
            onFinally() {
              if (onFinally != null) {
                tmp();
              }
            },
          };
          let result = userId(_location[5]).openAcceptFriendRequestConfirmModal(obj3);
          let obj7 = userId(_location[5]);
        } else {
          let obj = { userId, applicationId, location: _location };
          ({ userId: userId2, applicationId: applicationId2, confirmStrangerRequest } = obj);
          if (confirmStrangerRequest === undefined) {
            confirmStrangerRequest = false;
          }
          if (null != applicationId2) {
            let obj4 = { userId: userId2, applicationId: applicationId2 };
            let result1 = applicationId(_location[3]).acceptGameFriendRequest(obj4);
            let obj5 = applicationId(_location[3]);
          } else {
            let obj6 = { userId: userId2, confirmStrangerRequest, context: null };
            const obj8 = { location: obj.location };
            obj6.context = obj8;
            result1 = applicationId(_location[4]).acceptFriendRequest(obj6);
            let obj2 = applicationId(_location[4]);
          }
          const nextPromise = result1.then((body) => {
            const obj = { userId, applicationId, location: _location, onConfirm, onSuccess, onCancel };
            let code;
            if (body != null) {
              body = body.body;
              if (body != null) {
                code = body.code;
              }
            }
            if (code === AbortCodes.RELATIONSHIP_INVALID_NO_CONFIRMATION) {
              const obj3 = { type: "UPDATE_STRANGER_STATUS", userId: obj.userId, isStranger: true };
              DispatcherDefault.dispatch(obj3);
              const obj5 = {
                onConfirm() {
                  return acceptConfirmedFriendRequest(obj);
                },
                onCancel() {
                  onCancel = obj.onCancel;
                  if (onCancel != null) {
                    onCancel();
                  }
                },
              };
              const result = AcceptFriendRequestModalActionCreators.openAcceptFriendRequestConfirmModal(obj5);
              let flag = true;
            } else {
              let ok;
              if (body != null) {
                ok = body.ok;
              }
              flag = false;
              if (ok) {
                const obj7 = { type: "UPDATE_STRANGER_STATUS", userId: obj.userId, isStranger: false };
                DispatcherDefault.dispatch(obj7);
                flag = false;
              }
            }
            if (!flag) {
              if (onConfirm != null) {
                onConfirm();
              }
              if (onSuccess != null) {
                onSuccess();
              }
            }
          });
          result1
            .then((body) => {
              const obj = { userId, applicationId, location: _location, onConfirm, onSuccess, onCancel };
              let code;
              if (body != null) {
                body = body.body;
                if (body != null) {
                  code = body.code;
                }
              }
              if (code === AbortCodes.RELATIONSHIP_INVALID_NO_CONFIRMATION) {
                const obj3 = { type: "UPDATE_STRANGER_STATUS", userId: obj.userId, isStranger: true };
                DispatcherDefault.dispatch(obj3);
                const obj5 = {
                  onConfirm() {
                    return acceptConfirmedFriendRequest(obj);
                  },
                  onCancel() {
                    onCancel = obj.onCancel;
                    if (onCancel != null) {
                      onCancel();
                    }
                  },
                };
                const result = AcceptFriendRequestModalActionCreators.openAcceptFriendRequestConfirmModal(obj5);
                let flag = true;
              } else {
                let ok;
                if (body != null) {
                  ok = body.ok;
                }
                flag = false;
                if (ok) {
                  const obj7 = { type: "UPDATE_STRANGER_STATUS", userId: obj.userId, isStranger: false };
                  DispatcherDefault.dispatch(obj7);
                  flag = false;
                }
              }
              if (!flag) {
                if (onConfirm != null) {
                  onConfirm();
                }
                if (onSuccess != null) {
                  onSuccess();
                }
              }
            })
            .catch((error) => {
              const obj = { userId, applicationId, location: _location, onConfirm, onSuccess, onCancel };
              let code;
              if (error != null) {
                const body = error.body;
                if (body != null) {
                  code = body.code;
                }
              }
              if (code === AbortCodes.RELATIONSHIP_INVALID_NO_CONFIRMATION) {
                const obj3 = { type: "UPDATE_STRANGER_STATUS", userId: obj.userId, isStranger: true };
                DispatcherDefault.dispatch(obj3);
                const obj5 = {
                  onConfirm() {
                    return acceptConfirmedFriendRequest(obj);
                  },
                  onCancel() {
                    onCancel = obj.onCancel;
                    if (onCancel != null) {
                      onCancel();
                    }
                  },
                };
                const result = AcceptFriendRequestModalActionCreators.openAcceptFriendRequestConfirmModal(obj5);
                let flag = true;
              } else {
                let ok;
                if (error != null) {
                  ok = error.ok;
                }
                flag = false;
                if (ok) {
                  const obj7 = { type: "UPDATE_STRANGER_STATUS", userId: obj.userId, isStranger: false };
                  DispatcherDefault.dispatch(obj7);
                  flag = false;
                }
              }
              if (!flag) {
                if (onConfirm != null) {
                  onConfirm();
                }
              }
            })
            .finally(() => {
              if (onFinally != null) {
                tmp();
              }
            });
          const catchPromise = result1
            .then((body) => {
              const obj = { userId, applicationId, location: _location, onConfirm, onSuccess, onCancel };
              let code;
              if (body != null) {
                body = body.body;
                if (body != null) {
                  code = body.code;
                }
              }
              if (code === AbortCodes.RELATIONSHIP_INVALID_NO_CONFIRMATION) {
                const obj3 = { type: "UPDATE_STRANGER_STATUS", userId: obj.userId, isStranger: true };
                DispatcherDefault.dispatch(obj3);
                const obj5 = {
                  onConfirm() {
                    return acceptConfirmedFriendRequest(obj);
                  },
                  onCancel() {
                    onCancel = obj.onCancel;
                    if (onCancel != null) {
                      onCancel();
                    }
                  },
                };
                const result = AcceptFriendRequestModalActionCreators.openAcceptFriendRequestConfirmModal(obj5);
                let flag = true;
              } else {
                let ok;
                if (body != null) {
                  ok = body.ok;
                }
                flag = false;
                if (ok) {
                  const obj7 = { type: "UPDATE_STRANGER_STATUS", userId: obj.userId, isStranger: false };
                  DispatcherDefault.dispatch(obj7);
                  flag = false;
                }
              }
              if (!flag) {
                if (onConfirm != null) {
                  onConfirm();
                }
                if (onSuccess != null) {
                  onSuccess();
                }
              }
            })
            .catch((error) => {
              const obj = { userId, applicationId, location: _location, onConfirm, onSuccess, onCancel };
              let code;
              if (error != null) {
                const body = error.body;
                if (body != null) {
                  code = body.code;
                }
              }
              if (code === AbortCodes.RELATIONSHIP_INVALID_NO_CONFIRMATION) {
                const obj3 = { type: "UPDATE_STRANGER_STATUS", userId: obj.userId, isStranger: true };
                DispatcherDefault.dispatch(obj3);
                const obj5 = {
                  onConfirm() {
                    return acceptConfirmedFriendRequest(obj);
                  },
                  onCancel() {
                    onCancel = obj.onCancel;
                    if (onCancel != null) {
                      onCancel();
                    }
                  },
                };
                const result = AcceptFriendRequestModalActionCreators.openAcceptFriendRequestConfirmModal(obj5);
                let flag = true;
              } else {
                let ok;
                if (error != null) {
                  ok = error.ok;
                }
                flag = false;
                if (ok) {
                  const obj7 = { type: "UPDATE_STRANGER_STATUS", userId: obj.userId, isStranger: false };
                  DispatcherDefault.dispatch(obj7);
                  flag = false;
                }
              }
              if (!flag) {
                if (onConfirm != null) {
                  onConfirm();
                }
              }
            });
        }
      }
    }
    return acceptConfirmedFriendRequest({ userId, applicationId, location: _location, onConfirm, onSuccess }).finally(
      onFinally,
    );
  },
  getDisplayName(id) {
    let nickname = RelationshipStore.getNickname(id.id);
    if (nickname == null) {
      nickname = UserUtilsDefault.getName(id);
    }
    return nickname;
  },
};
