// discord_app/actions/RelationshipActionCreators.tsx
import DispatcherDefault from "../Dispatcher.tsx";
import util from "../intl/index.native.tsx";
import HTTPUtils from "../../discord_common/js/packages/http-utils/HTTPUtils.tsx";
import shared from "../design/shared.tsx";
import UserUtilsDefault from "../utils/UserUtils.tsx";
import QualtricsActionCreatorsDefault from "../modules/qualtrics/QualtricsActionCreators.tsx";
import SurveyActionTypes from "../../discord_common/js/shared/shared-constants/SurveyActionTypes.tsx";
import AlertActionCreatorsDefault from "AlertActionCreators.tsx";
import openQuarantineModeInfoModalDefault from "../modules/quarantine/openQuarantineModeInfoModal.native.tsx";
import ContextMenuActionCreators from "ContextMenuActionCreators.tsx";
import SafetyToastsActionCreatorsDefault from "../modules/safety_common/SafetyToastsActionCreators.native.tsx";
import SafetyToastsUtils from "../modules/safety_common/SafetyToastsUtils.tsx";
import ClaimAccountModalActionCreatorsAll from "../modules/claim_account/ClaimAccountModalActionCreators.native.tsx";
import UserLimitedAccessUtils from "../modules/user_limited_access/UserLimitedAccessUtils.tsx";
import FriendsUtils from "../utils/FriendsUtils.tsx";
import getRequestFailureMessageDefault from "../modules/network/getRequestFailureMessage.tsx";
import getSteamFriendRequestNoteDefault from "../modules/people/getSteamFriendRequestNote.tsx";
import _slicedToArray from "../../_runtime/metro/00032__.js";
import asyncGeneratorStep from "../../_runtime/00005_asyncGeneratorStep.js";
import ConnectedAccountsStore from "../stores/ConnectedAccountsStore.tsx";
import RelationshipStore from "../stores/RelationshipStore.tsx";
import UserStore from "../stores/UserStore.tsx";

require = fn;
function handleRelationshipAddError(error, SHOW_ALWAYS, userTag, type) {
  ({ status, body } = error);
  let code = body;
  if (body) {
    code = body.code;
  }
  if (429 === status) {
    if (SHOW_ALWAYS === obj.SHOW_ALWAYS) {
      obj = { title: null, body: null, confirmText: null };
      let intl12 = util.intl;
      let string2 = intl12.string;
      let t2 = util.t;
      if (tmp) {
        obj.title = string2(t2.Whhv4w);
        const intl11 = util.intl;
        obj.body = intl11.string(util.t.GX91jv);
        intl12 = util.intl;
        string2 = intl12.string;
        t2 = string2(util.t.BddRzS);
        obj.confirmText = t2;
        let tmp23 = require;
        let tmp24 = obj;
      } else {
        obj.title = string2(t2["3D5eox"]);
        const intl9 = util.intl;
        obj.body = intl9.string(util.t.TuJriJ);
        const intl10 = util.intl;
        obj.confirmText = intl10.string(util.t.DppXIx);
        tmp23 = require;
        tmp24 = obj;
      }
      obj = tmp23(6831).closeContextMenu();
      const tmp23Result = tmp23(6831);
      AlertActionCreatorsDefault.show(tmp24);
    }
  } else {
    if (403 === status) {
      if (code === constants.EMAIL_VERIFICATION_REQUIRED) {
        obj2 = { title: null, body: null, confirmText: null, onConfirm: null };
        const intl6 = util.intl;
        obj2.title = intl6.string(util.t.Gqf33E);
        const intl7 = util.intl;
        obj2.body = intl7.string(util.t.GHOBdx);
        const intl8 = util.intl;
        obj2.confirmText = intl8.string(util.t.HbTSE6);
        obj2.onConfirm = function onConfirm() {
          const result = ClaimAccountModalActionCreatorsAll.openClaimAccountModal();
        };
        ContextMenuActionCreators.closeContextMenu();
        AlertActionCreatorsDefault.show(obj2);
      }
    }
    if (code === constants.USER_QUARANTINED) {
      ContextMenuActionCreators.closeContextMenu();
      openQuarantineModeInfoModalDefault();
    } else {
      if (!obj12.isLimitedAccessErrorCode(status, code)) {
        if (code !== constants.RELATIONSHIP_INVALID_NO_CONFIRMATION) {
          if (SHOW_ALWAYS === obj.SHOW_ALWAYS) {
            if (null != userTag) {
              let num = code;
              if (!code) {
                num = 0;
              }
              let humanizeAbortCodeResult = FriendsUtils.humanizeAbortCode(num, userTag);
              const tmp27Result = FriendsUtils;
            } else {
              const intl = util.intl;
              humanizeAbortCodeResult = intl.string(util.t.paDJBM);
            }
            if (code === constants.TOO_MANY_BLOCKED_USERS) {
              const intl3 = util.intl;
              let stringResult = intl3.string(util.t.sIGo1i);
            } else {
              const intl2 = util.intl;
              stringResult = intl2.string(util.t.fEptJP);
            }
            let tmp7 = getRequestFailureMessageDefault(error);
            if (tmp7 == null) {
              if (tmp) {
                humanizeAbortCodeResult = stringResult;
              }
              tmp7 = humanizeAbortCodeResult;
            }
            const intl4 = util.intl;
            const string = intl4.string;
            const t = util.t;
            if (tmp) {
              let stringResult1 = string(t.R0RpRX);
            } else {
              stringResult1 = string(t["6moJ8s"]);
            }
            const obj3 = { title: stringResult1, body: tmp7, confirmText: null };
            const intl5 = util.intl;
            obj3.confirmText = intl5.string(util.t.BddRzS);
            ContextMenuActionCreators.closeContextMenu();
            const tmp27Result2 = ContextMenuActionCreators;
            AlertActionCreatorsDefault.show(obj3);
            const tmp6Result = AlertActionCreatorsDefault;
          }
        }
      }
      obj12 = UserLimitedAccessUtils;
    }
  }
  throw error;
}
function fireFriendRequestSurveyAction(arg0) {
  if (arg0 === constants2.PENDING_INCOMING) {
    QualtricsActionCreatorsDefault.fireSurveyAction(SurveyActionTypes.SurveyActionTypes.FRIEND_REQUEST_ACCEPTED);
  } else if (arg0 === tmp.NONE) {
    QualtricsActionCreatorsDefault.fireSurveyAction(SurveyActionTypes.SurveyActionTypes.FRIEND_REQUEST_SENT);
  }
}
const Constants = fn(1071);
({ Endpoints: closure_9, AbortCodes: closure_10, RelationshipTypes: closure_11 } = Constants);
const SafetyToastType = fn(8186).SafetyToastType;
const items = [,];
({ SPAM: arr[0], IGNORED: arr[1] } = fn(8197).ClearFriendRequestFilters);
const RelationshipErrorUXConfig = {
  SHOW_ALWAYS: 0,
  [0]: "SHOW_ALWAYS",
  SHOW_ONLY_IF_ACTION_NEEDED: 1,
  [1]: "SHOW_ONLY_IF_ACTION_NEEDED",
};
let obj2 = {
  sendRequest(arg0) {
    ({
      discordTag: require,
      context: importDefault,
      captchaPayload: importAll,
      note: dependencyMap,
      errorUxConfig,
    } = arg0);
    if (errorUxConfig === undefined) {
      errorUxConfig = obj.SHOW_ALWAYS;
    }
    return (async () => {
      if (c5 === 2) {
        c5 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp6 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "JSON", done: null };
        }
      } else {
        try {
          c5 = 2;
          if (0 !== v2) {
            if (1 === v2) {
              dependencyMap = 0;
              handleRelationshipAddError(closure_2, closure_129_4, closure_129_0);
            } else if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              dependencyMap = 0;
              c5 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              closure_128_1 = value;
              fireFriendRequestSurveyAction(closure_128_0);
              dependencyMap = 0;
              c5 = 3;
              obj = { value: closure_128_1, done: true };
              return obj;
            }
          }
          if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            closure_1 = tmp3;
            closure_0 = closure_129_4;
            closure_128_0 = undefined;
            closure_128_1 = undefined;
            [tmp27, tmp42] = v2(_require.split("#"), 2);
            let HTTP = UserStore.findByTag(merged, tmp42);
            if (null != HTTP) {
              let NONE = relationshipType.getRelationshipType(HTTP.id);
            } else {
              NONE = constants.NONE;
            }
            closure_128_0 = NONE;
            dependencyMap = 1;
            HTTP = closure_0(1289).HTTP;
            const request = {
              url: closure_1_9.USER_RELATIONSHIPS(),
              body: null,
              context: null,
              oldFormErrors: true,
              rejectWithError: null,
            };
            const obj6 = { username: merged, discriminator: null, note: null };
            const _parseInt = parseInt;
            obj6.discriminator = parseInt(tmp42);
            obj6.note = note;
            merged = Object.assign(importAll);
            request.body = obj6;
            request.context = context;
            const tmp41 = v2(_require.split("#"), 2);
            request.rejectWithError = closure_0(1289).rejectWithMigratedError();
            HTTP.post(request);
            v2 = 2;
            c5 = 1;
            const obj5 = closure_0(1289);
          }
        } catch (tmp30) {
          closure_2 = tmp30;
          if (tmp4 === dependencyMap) {
            c5 = tmp2;
            throw tmp30;
          } else {
            v2 = tmp;
          }
        }
      }
    })();
  },
  addRelationship(captchaPayload, arg1) {
    ({ userId, context, type } = captchaPayload);
    importDefault = arg1;
    let SHOW_ALWAYS = SHOW_ONLY_IF_ACTION_NEEDED;
    ({ fromFriendSuggestion, confirmStrangerRequest, steamAccountId } = captchaPayload);
    if (SHOW_ONLY_IF_ACTION_NEEDED === undefined) {
      SHOW_ALWAYS = obj.SHOW_ALWAYS;
    }
    dependencyMap = UserStore.getUser(userId);
    const relationshipType = RelationshipStore.getRelationshipType(userId);
    let _location;
    if (context != null) {
      _location = context.location;
    }
    obj = {
      location: _location,
      steamAccountId,
      relationshipType,
      type,
      accounts: ConnectedAccountsStore.getAccounts(),
    };
    const tmp4Result = getSteamFriendRequestNoteDefault(obj);
    const HTTP = type(1289).HTTP;
    const request = {
      url: closure_9.USER_RELATIONSHIP(userId),
      body: null,
      context: null,
      oldFormErrors: true,
      rejectWithError: null,
    };
    if (null == tmp4Result) {
      let obj3 = {};
    } else {
      obj3 = { note: tmp4Result };
    }
    const merged = Object.assign(obj3);
    const merged1 = Object.assign(captchaPayload.captchaPayload);
    request.body = {
      type,
      from_friend_suggestion: fromFriendSuggestion,
      confirm_stranger_request: confirmStrangerRequest,
    };
    request.context = context;
    obj2 = { type, from_friend_suggestion: fromFriendSuggestion, confirm_stranger_request: confirmStrangerRequest };
    request.rejectWithError = type(1289).rejectWithMigratedError();
    const tmp7Result = type(1289);
    const putResult = HTTP.put(request);
    return HTTP.put(request)
      .then(() => {
        if (type === constants2.BLOCKED) {
          if (relationshipType !== constants2.BLOCKED) {
            QualtricsActionCreatorsDefault.fireSurveyAction(SurveyActionTypes.SurveyActionTypes.USER_BLOCKED);
          }
          if (closure_1 != null) {
            tmp14();
          }
        }
        if (!tmp4) {
          if (relationshipType === constants2.PENDING_INCOMING) {
            QualtricsActionCreatorsDefault.fireSurveyAction(
              SurveyActionTypes.SurveyActionTypes.FRIEND_REQUEST_ACCEPTED,
            );
          } else if (tmp5 === constants2.NONE) {
            QualtricsActionCreatorsDefault.fireSurveyAction(SurveyActionTypes.SurveyActionTypes.FRIEND_REQUEST_SENT);
          }
        }
        tmp4 = null != type && type !== constants2.FRIEND;
      })
      .catch((error) => {
        handleRelationshipAddError(error, SHOW_ALWAYS, UserUtilsDefault.getUserTag(closure_3), type);
      });
  },
  acceptFriendRequest(captchaPayload) {
    return obj2.addRelationship(captchaPayload, function onSuccess() {
      const AccessibilityAnnouncer = require("shared").AccessibilityAnnouncer;
      const intl = require("util").intl;
      AccessibilityAnnouncer.announce(intl.string(require("util").t["3goNa5"]));
    });
  },
  cancelFriendRequest(arg0, arg1) {
    return obj2.removeRelationship(arg0, arg1, function onSuccess() {
      const AccessibilityAnnouncer = require("shared").AccessibilityAnnouncer;
      const intl = require("util").intl;
      AccessibilityAnnouncer.announce(intl.string(require("util").t.pLUaxR));
    });
  },
  removeFriend(arg0, arg1) {
    obj2.removeRelationship(arg0, arg1, function onSuccess() {
      const AccessibilityAnnouncer = require("shared").AccessibilityAnnouncer;
      const intl = require("util").intl;
      AccessibilityAnnouncer.announce(intl.string(require("util").t.vGSLa2));
    });
  },
  blockUser(id, context, channelId) {
    closure_0 = id;
    closure_1 = channelId;
    return obj2.addRelationship({ userId: id, context, type: constants2.BLOCKED }, function onSuccess() {
      const AccessibilityAnnouncer = shared.AccessibilityAnnouncer;
      AccessibilityAnnouncer.announce(
        SafetyToastsUtils.getSafetyToastTypeContent(SafetyToastType.BLOCK_SUCCESS, closure_0, closure_1),
      );
    });
  },
  unblockUser(id, arg1, channelId, onError) {
    closure_0 = id;
    closure_1 = channelId;
    onError = undefined;
    if (onError != null) {
      onError = onError.onError;
    }
    return obj2.removeRelationship(
      id,
      arg1,
      function onSuccess() {
        const AccessibilityAnnouncer = shared.AccessibilityAnnouncer;
        AccessibilityAnnouncer.announce(
          SafetyToastsUtils.getSafetyToastTypeContent(SafetyToastType.UNBLOCK_SUCCESS, closure_0, closure_1),
        );
        if (onError != null) {
          const onSuccess = onError.onSuccess;
          if (onSuccess != null) {
            onSuccess();
          }
        }
      },
      onError,
    );
  },
  removeRelationship(userId, context, arg2, arg3) {
    const _require = arg2;
    closure_1 = arg3;
    const HTTP = require("HTTPUtils").HTTP;
    obj = {
      url: closure_9.USER_RELATIONSHIP(userId),
      context,
      oldFormErrors: true,
      rejectWithError: require("HTTPUtils").rejectWithMigratedError(),
    };
    obj2 = require("HTTPUtils");
    const delResult = HTTP.del(obj);
    return HTTP.del(obj)
      .then(() => {
        if (closure_0 != null) {
          tmp();
        }
      })
      .catch(() => {
        const AccessibilityAnnouncer = shared.AccessibilityAnnouncer;
        const intl = util.intl;
        AccessibilityAnnouncer.announce(intl.string(util.t.n6Jo3E));
        if (null != closure_1) {
          closure_1();
        } else {
          SafetyToastsActionCreatorsDefault.showFailedToast();
        }
      });
  },
  updateRelationship(userId, c0) {
    const HTTP = HTTPUtils.HTTP;
    const request = {
      url: React6.USER_RELATIONSHIP(userId),
      body: null,
      rejectWithError: HTTPUtils.rejectWithMigratedError(),
    };
    const body = { nickname };
    request.body = body;
    return HTTP.patch(request);
  },
  fetchRelationships() {
    const HTTP = HTTPUtils.HTTP;
    value = HTTP.get({ url: React6.USER_RELATIONSHIPS(), oldFormErrors: true, rejectWithError: true });
    value.then(
      (body) => DispatcherDefault.dispatch({ type: "LOAD_RELATIONSHIPS_SUCCESS", relationships: body.body }),
      () => DispatcherDefault.dispatch({ type: "LOAD_RELATIONSHIPS_FAILURE" }),
    );
  },
  clearPendingRelationships() {
    const HTTP = HTTPUtils.HTTP;
    const request = {
      url: React6.USER_RELATIONSHIPS(),
      query: null,
      rejectWithError: HTTPUtils.rejectWithMigratedError(),
    };
    const query = { relationship_type: constants2.PENDING_INCOMING };
    request.query = query;
    const delResult = HTTP.del(request);
    return HTTP.del(request)
      .then(() => {
        DispatcherDefault.dispatch({ type: "RELATIONSHIP_PENDING_INCOMING_REMOVED" });
      })
      .catch(() => {
        const AccessibilityAnnouncer = require("shared").AccessibilityAnnouncer;
        const intl = require("util").intl;
        AccessibilityAnnouncer.announce(intl.string(require("util").t.n6Jo3E));
      });
  },
  clearPendingSpamAndIgnored() {
    const HTTP = HTTPUtils.HTTP;
    const request = {
      url: React6.USER_RELATIONSHIPS(),
      query: null,
      body: { filters: items },
      rejectWithError: HTTPUtils.rejectWithMigratedError(),
    };
    const query = { relationship_type: constants2.PENDING_INCOMING };
    request.query = query;
    obj2 = { filters: items };
    const delResult = HTTP.del(request);
    return HTTP.del(request)
      .then(() => {
        DispatcherDefault.dispatch({ type: "RELATIONSHIP_PENDING_INCOMING_REMOVED", filters });
      })
      .catch(() => {
        const AccessibilityAnnouncer = require("shared").AccessibilityAnnouncer;
        const intl = require("util").intl;
        AccessibilityAnnouncer.announce(intl.string(require("util").t.n6Jo3E));
      });
  },
  ignoreUser(id, IGNORE_CONFIRMATION_ACTION_SHEET, channelId) {
    const _require = id;
    const HTTP = require("HTTPUtils").HTTP;
    obj = {
      url: closure_9.IGNORE_USER(id),
      context: { location: IGNORE_CONFIRMATION_ACTION_SHEET },
      rejectWithError: require("HTTPUtils").rejectWithMigratedError(),
    };
    obj2 = { location: IGNORE_CONFIRMATION_ACTION_SHEET };
    let obj3 = require("HTTPUtils");
    const putResult = HTTP.put(obj);
    return HTTP.put(obj)
      .then(() => {
        obj = DispatcherDefault;
        obj.dispatch({ type: "RELATIONSHIP_IGNORE_USER_SUCCESS", userId, timestamp: Date.now() });
        obj2 = { type: "RELATIONSHIP_IGNORE_USER_SUCCESS", userId, timestamp: Date.now() };
        const result = SafetyToastsActionCreatorsDefault.showIgnoreSuccessToast(userId, closure_1);
        const AccessibilityAnnouncer = shared.AccessibilityAnnouncer;
        AccessibilityAnnouncer.announce(
          SafetyToastsUtils.getSafetyToastTypeContent(SafetyToastType.IGNORE_SUCCESS, userId, closure_1),
        );
      })
      .catch(() => {
        channelId(8191).showFailedToast();
        const AccessibilityAnnouncer = userId(5405).AccessibilityAnnouncer;
        const intl = userId(1114).intl;
        AccessibilityAnnouncer.announce(intl.string(userId(1114).t.n6Jo3E));
      });
  },
  unignoreUser(id, UserProfileRemediatedNotice, channelId) {
    const _require = id;
    const HTTP = require("HTTPUtils").HTTP;
    obj = {
      url: closure_9.IGNORE_USER(id),
      context: { location: UserProfileRemediatedNotice },
      rejectWithError: require("HTTPUtils").rejectWithMigratedError(),
    };
    obj2 = { location: UserProfileRemediatedNotice };
    let obj3 = require("HTTPUtils");
    const delResult = HTTP.del(obj);
    return HTTP.del(obj)
      .then(() => {
        DispatcherDefault.dispatch({ type: "RELATIONSHIP_UNIGNORE_USER_SUCCESS", userId });
        obj2 = { type: "RELATIONSHIP_UNIGNORE_USER_SUCCESS", userId };
        const result = SafetyToastsActionCreatorsDefault.showUnignoreSuccessToast(userId, closure_1);
        const AccessibilityAnnouncer = shared.AccessibilityAnnouncer;
        AccessibilityAnnouncer.announce(
          SafetyToastsUtils.getSafetyToastTypeContent(SafetyToastType.UNIGNORE_SUCCESS, userId, closure_1),
        );
      })
      .catch(() => {
        channelId(8191).showFailedToast();
        const AccessibilityAnnouncer = userId(5405).AccessibilityAnnouncer;
        const intl = userId(1114).intl;
        AccessibilityAnnouncer.announce(intl.string(userId(1114).t.n6Jo3E));
      });
  },
};
const size = fn(2);
let result = size.fileFinishedImporting("actions/RelationshipActionCreators.tsx");

export default obj2;
export { RelationshipErrorUXConfig };
