// discord_app/modules/conjure/publish/ConjurePublishStatusStore.tsx
import initializeDefault from "../../../../discord_common/js/packages/flux/index.tsx";
import discord_common_shallowEqual from "../../../../discord_common/js/packages/shallow-equal/shallowEqual.tsx";
import DispatcherDefault from "../../../Dispatcher.tsx";
import conjureViewsStatus from "../views/conjureViewsStatus.tsx";
import ConjureProjectStore from "../projects/ConjureProjectStore.tsx";

require = fn;
const map = new Map();
const set = new Set();
const map1 = new Map();
const map2 = new Map();
const map3 = new Map();
const map4 = new Map();
const map5 = new Map();
const map6 = new Map();
const set1 = new Set();
let closure_12 = [];
const Store = initializeDefault.Store;
class ConjurePublishStatusStore extends Store {}
const prototype = ConjurePublishStatusStore.prototype;
prototype["initialize"] = function initialize() {
  this.waitFor(ConjureProjectStore);
};
prototype["getPublishStatus"] = function getPublishStatus(arg0) {
  value = map.get(arg0);
  if (value == null) {
    value = null;
  }
  return value;
};
prototype["isProjectPublishing"] = function isProjectPublishing(projectId) {
  return set.has(projectId);
};
prototype["getPublishApprovalUrl"] = function getPublishApprovalUrl(projectId) {
  value = map1.get(projectId);
  if (value == null) {
    value = null;
  }
  return value;
};
prototype["getPublishApprovalCopy"] = function getPublishApprovalCopy(arg0) {
  value = map2.get(arg0);
  if (value == null) {
    value = null;
  }
  return value;
};
prototype["getPublishProgress"] = function getPublishProgress(projectId) {
  value = map3.get(projectId);
  if (value == null) {
    value = null;
  }
  return value;
};
prototype["getSafetyRecheck"] = function getSafetyRecheck(projectId) {
  value = map6.get(projectId);
  if (value == null) {
    value = null;
  }
  return value;
};
prototype["getPublishAdds"] = function getPublishAdds(projectId) {
  value = map5.get(projectId);
  if (value == null) {
    value = null;
  }
  return value;
};
prototype["getPublishFailure"] = function getPublishFailure(arg0) {
  value = map4.get(arg0);
  if (value == null) {
    value = null;
  }
  return value;
};
prototype["isAppChannelPending"] = function isAppChannelPending(arg0) {
  return set1.has(arg0);
};
let closure_13 = [];
let closure_14 = [];
let closure_15 = [];
const conjurePublishStatusStore = new ConjurePublishStatusStore(DispatcherDefault, {
  LOGOUT: function handleLogout() {
    if (0 === map.size) {
      if (0 === set.size) {
        if (0 === map1.size) {
          if (0 === map3.size) {
            if (0 === map4.size) {
              if (0 === map5.size) {
                if (0 === map6.size) {
                  if (0 === set1.size) {
                    return false;
                  }
                }
              }
            }
          }
        }
      }
    }
    map.clear();
    set.clear();
    map1.clear();
    map2.clear();
    map3.clear();
    map4.clear();
    map5.clear();
    map6.clear();
    set1.clear();
  },
  CONJURE_PROJECTS_FETCH_SUCCESS: function handleProjectsFetchSuccess() {
    let flag = false;
    const keys = map.keys();
    const iter = keys[Symbol.iterator]();
    const nextResult = iter.next();
    while (iter !== undefined) {
      let tmp3 = nextResult;
      if (null == ConjureProjectStore.getProject(nextResult)) {
        let deleteResult = map.delete(tmp3);
        flag = true;
      }
      continue;
    }
    const keys1 = map1.keys();
    for (const item10031 of keys1) {
      if (null == ConjureProjectStore.getProject(item10031)) {
        let deleteResult1 = map1.delete(item10031);
        flag = true;
      }
      continue;
    }
    const keys2 = map3.keys();
    for (const item10048 of keys2) {
      if (null == ConjureProjectStore.getProject(item10048)) {
        let deleteResult2 = map3.delete(item10048);
        flag = true;
      }
      continue;
    }
    const keys3 = map4.keys();
    for (const item10065 of keys3) {
      if (null == ConjureProjectStore.getProject(item10065)) {
        let deleteResult3 = map4.delete(item10065);
        flag = true;
      }
      continue;
    }
    return flag ? undefined : false;
  },
  CONJURE_PROJECT_PUBLISH_STATUS_UPDATE: function handleProjectPublishStatusUpdate(previewDevicePermissions) {
    ({ projectId, publishState, surface, previewAppChannels, newAppChannels } = previewDevicePermissions);
    if (newAppChannels === undefined) {
      newAppChannels = closure_14;
    }
    previewDevicePermissions = previewDevicePermissions.previewDevicePermissions;
    if (previewDevicePermissions === undefined) {
      previewDevicePermissions = closure_13;
    }
    let publishedRevision = previewDevicePermissions.publishedRevision;
    if (publishedRevision === undefined) {
      publishedRevision = null;
    }
    let publishedAt = previewDevicePermissions.publishedAt;
    if (publishedAt === undefined) {
      publishedAt = null;
    }
    let flag = previewDevicePermissions.publishing;
    if (flag === undefined) {
      flag = false;
    }
    ({ patchNotesSent, newUiUnpublished } = previewDevicePermissions);
    if (newUiUnpublished === undefined) {
      newUiUnpublished = false;
    }
    let flag2 = previewDevicePermissions.safetyHold;
    if (flag2 === undefined) {
      flag2 = false;
    }
    let externalApp = previewDevicePermissions.externalApp;
    if (externalApp === undefined) {
      externalApp = null;
    }
    let flag3 = previewDevicePermissions.externalAppDisabled;
    if (flag3 === undefined) {
      flag3 = false;
    }
    let externalAppTitle = previewDevicePermissions.externalAppTitle;
    if (externalAppTitle === undefined) {
      externalAppTitle = null;
    }
    let externalAppBody = previewDevicePermissions.externalAppBody;
    if (externalAppBody === undefined) {
      externalAppBody = null;
    }
    let views = previewDevicePermissions.views;
    if (views === undefined) {
      views = null;
    }
    let pendingChangesSummary = previewDevicePermissions.pendingChangesSummary;
    if (pendingChangesSummary === undefined) {
      pendingChangesSummary = closure_15;
    }
    let flag4 = previewDevicePermissions.pendingChangesSummaryLoading;
    if (flag4 === undefined) {
      flag4 = false;
    }
    let flag5 = previewDevicePermissions.coverCleared;
    if (flag5 === undefined) {
      flag5 = false;
    }
    let previewBot = previewDevicePermissions.previewBot;
    if (previewBot === undefined) {
      previewBot = null;
    }
    let deleteResult = !flag;
    if (!flag) {
      deleteResult = map1.delete(projectId);
    }
    let deleteResult1 = !flag;
    if (!flag) {
      deleteResult1 = map3.delete(projectId);
    }
    let deleteResult2 = !flag;
    if (!flag) {
      deleteResult2 = !set.has(projectId);
    }
    if (deleteResult2) {
      deleteResult2 = map5.delete(projectId);
    }
    value = map.get(projectId);
    let deleteResult3 = flag;
    if (!flag) {
      deleteResult3 = null != value && value.publishedRevision !== publishedRevision;
      const tmp18 = null != value && value.publishedRevision !== publishedRevision;
    }
    if (deleteResult3) {
      deleteResult3 = map4.delete(projectId);
    }
    if (null == patchNotesSent) {
      let patchNotesSent1;
      if (value != null) {
        patchNotesSent1 = value.patchNotesSent;
      }
      if (patchNotesSent1 == null) {
        patchNotesSent1 = closure_12;
      }
      patchNotesSent = patchNotesSent1;
    } else {
      let patchNotesSent2;
      if (value != null) {
        patchNotesSent2 = value.patchNotesSent;
      }
      if (patchNotesSent2 == null) {
        patchNotesSent2 = closure_12;
      }
      previewBot = patchNotesSent;
      patchNotesSent2.length === patchNotesSent.length &&
        patchNotesSent2.every(
          (publishedRevision, index) =>
            publishedRevision.publishedRevision === previewBot[index].publishedRevision &&
            publishedRevision.messageId === tmp[index].messageId,
        );
    }
    if (!deleteResult) {
      if (!deleteResult1) {
        if (!deleteResult2) {
          if (!deleteResult3) {
            let publishState1;
            if (value != null) {
              publishState1 = value.publishState;
            }
            if (publishState1 === publishState) {
              if (value.surface === surface) {
                if (obj5.areArraysShallowEqual(value.previewAppChannels, previewAppChannels)) {
                  let newAppChannels2 = value.newAppChannels;
                  if (newAppChannels2 == null) {
                    newAppChannels2 = closure_14;
                  }
                  if (tmp33Result.areArraysShallowEqual(newAppChannels2, newAppChannels)) {
                    let previewDevicePermissions2 = value.previewDevicePermissions;
                    if (previewDevicePermissions2 == null) {
                      previewDevicePermissions2 = closure_13;
                    }
                    if (tmp33Result4.areArraysShallowEqual(previewDevicePermissions2, previewDevicePermissions)) {
                      if (value.publishedRevision === publishedRevision) {
                        if (value.publishedAt === publishedAt) {
                          if (value.publishing === flag) {
                            if (value.patchNotesSent === patchNotesSent) {
                              if (value.newUiUnpublished === newUiUnpublished) {
                                let flag6 = value.safetyHold;
                                if (flag6 == null) {
                                  flag6 = false;
                                }
                                if (flag6 === flag2) {
                                  let externalApp1 = value.externalApp;
                                  if (externalApp1 == null) {
                                    externalApp1 = null;
                                  }
                                  if (externalApp1 === externalApp) {
                                    let flag7 = value.externalAppDisabled;
                                    if (flag7 == null) {
                                      flag7 = false;
                                    }
                                    if (flag7 === flag3) {
                                      let externalAppTitle1 = value.externalAppTitle;
                                      if (externalAppTitle1 == null) {
                                        externalAppTitle1 = null;
                                      }
                                      if (externalAppTitle1 === externalAppTitle) {
                                        let externalAppBody1 = value.externalAppBody;
                                        if (externalAppBody1 == null) {
                                          externalAppBody1 = null;
                                        }
                                        if (externalAppBody1 === externalAppBody) {
                                          let views1 = value.views;
                                          if (views1 == null) {
                                            views1 = null;
                                          }
                                          if (tmp33Result5.sameConjureViewsStatus(views1, views)) {
                                            let pendingChangesSummary2 = value.pendingChangesSummary;
                                            if (pendingChangesSummary2 == null) {
                                              pendingChangesSummary2 = closure_15;
                                            }
                                            if (
                                              tmp33Result6.areArraysShallowEqual(
                                                pendingChangesSummary2,
                                                pendingChangesSummary,
                                              )
                                            ) {
                                              let flag8 = value.pendingChangesSummaryLoading;
                                              if (flag8 == null) {
                                                flag8 = false;
                                              }
                                              if (flag8 === flag4) {
                                                let flag9 = value.coverCleared;
                                                if (flag9 == null) {
                                                  flag9 = false;
                                                }
                                                if (flag9 === flag5) {
                                                  let previewBot1 = value.previewBot;
                                                  if (previewBot1 == null) {
                                                    previewBot1 = null;
                                                  }
                                                  let tmp29 = previewBot1 === previewBot;
                                                  if (!tmp29) {
                                                    let tmp30 = null != previewBot1 && null != previewBot;
                                                    if (tmp30) {
                                                      let everyResult =
                                                        previewBot1.hasBotSurface === previewBot.hasBotSurface &&
                                                        previewBot1.commands.length === previewBot.commands.length;
                                                      if (everyResult) {
                                                        const commands = previewBot1.commands;
                                                        everyResult = commands.every(
                                                          (type, index) =>
                                                            type.type === previewBot.commands[index].type &&
                                                            type.name === previewBot.commands[index].name &&
                                                            type.description ===
                                                              previewBot.commands[index].description &&
                                                            type.dmCapable === previewBot.commands[index].dmCapable,
                                                        );
                                                      }
                                                      tmp30 = everyResult;
                                                    }
                                                    tmp29 = tmp30;
                                                  }
                                                  if (tmp29) {
                                                    return false;
                                                  }
                                                }
                                              }
                                            }
                                            tmp33Result6 = discord_common_shallowEqual;
                                          }
                                          tmp33Result5 = conjureViewsStatus;
                                        }
                                      }
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                    tmp33Result4 = discord_common_shallowEqual;
                  }
                  tmp33Result = discord_common_shallowEqual;
                }
                obj5 = discord_common_shallowEqual;
              }
            }
          }
        }
      }
    }
    const result = map.set(projectId, {
      publishState,
      surface,
      previewAppChannels,
      newAppChannels,
      previewDevicePermissions,
      publishedRevision,
      publishedAt,
      publishing: flag,
      patchNotesSent,
      newUiUnpublished,
      safetyHold: flag2,
      externalApp,
      externalAppDisabled: flag3,
      externalAppTitle,
      externalAppBody,
      views,
      pendingChangesSummary,
      pendingChangesSummaryLoading: flag4,
      coverCleared: flag5,
      previewBot,
    });
  },
  CONJURE_PROJECT_PUBLISH_START: function handleProjectPublishStart(arg0) {
    ({ projectId, adds } = arg0);
    set.add(projectId);
    map4.delete(projectId);
    if (null == adds) {
      map5.delete(projectId);
    } else {
      const result = map5.set(projectId, adds);
    }
  },
  CONJURE_PROJECT_PUBLISH_SETTLE: function handleProjectPublishSettle(projectId) {
    projectId = projectId.projectId;
    let deleteResult = set.delete(projectId);
    value = map.get(projectId);
    let publishing;
    if (value != null) {
      publishing = value.publishing;
    }
    let deleteResult2 = true !== publishing;
    let deleteResult1 = deleteResult2;
    if (deleteResult2) {
      deleteResult1 = map3.delete(projectId);
    }
    if (deleteResult2) {
      deleteResult2 = map5.delete(projectId);
    }
    if (!deleteResult) {
      deleteResult = deleteResult1;
    }
    if (!deleteResult) {
      deleteResult = deleteResult2;
    }
    return deleteResult;
  },
  CONJURE_PROJECT_PUBLISH_FAILED: function handleProjectPublishFailed(arg0) {
    ({ projectId, message } = arg0);
    if (map4.get(projectId) === message) {
      return false;
    } else {
      const result = map4.set(projectId, message);
    }
  },
  CONJURE_PROJECT_PUBLISH_APPROVAL: function handleProjectPublishApproval(arg0) {
    ({ projectId, approvalUrl, approvalCopy } = arg0);
    if (null == approvalUrl) {
      map2.delete(projectId);
      let deleteResult1 = map1.delete(projectId);
    } else {
      deleteResult1 = map1.get(projectId) !== approvalUrl;
      if (deleteResult1) {
        const result = map1.set(projectId, approvalUrl);
        if (null == approvalCopy) {
          map2.delete(projectId);
        } else {
          const result1 = map2.set(projectId, approvalCopy);
        }
      }
    }
    return deleteResult1;
  },
  CONJURE_PROJECT_SAFETY_RECHECK: function handleProjectSafetyRecheck(arg0) {
    ({ projectId, recheck } = arg0);
    if (null == recheck) {
      return map6.delete(projectId);
    } else {
      const result = map6.set(projectId, recheck);
    }
  },
  CONJURE_PROJECT_PUBLISH_PROGRESS: function handleProjectPublishProgress(arg0) {
    ({ projectId, progress } = arg0);
    value = map3.get(projectId);
    let stage;
    if (value != null) {
      stage = value.stage;
    }
    if (stage === progress.stage) {
      return false;
    } else {
      const result = map3.set(projectId, progress);
    }
  },
  CONJURE_PROJECT_APP_CHANNEL_PENDING: function handleProjectAppChannelPending(arg0) {
    ({ projectId, pending } = arg0);
    if (set1.has(projectId) === pending) {
      return false;
    } else if (pending) {
      set1.add(projectId);
    } else {
      set1.delete(projectId);
    }
  },
  CONJURE_PROJECT_PATCH_NOTES_SENT: function handleProjectPatchNotesSent(arg0) {
    ({ projectId, sent } = arg0);
    value = map.get(projectId);
    if (null == value) {
      return false;
    } else {
      const obj2 = {};
      const merged = Object.assign(value);
      let patchNotesSent = value.patchNotesSent;
      if (patchNotesSent == null) {
        patchNotesSent = closure_12;
      }
      items = [];
      items[
        HermesBuiltin.arraySpread(
          patchNotesSent.filter((publishedRevision) => publishedRevision.publishedRevision !== sent.publishedRevision),
          0,
        )
      ] = sent;
      obj2.patchNotesSent = items;
      const result = map.set(projectId, obj2);
    }
  },
  CONJURE_PROJECT_DELETE_SUCCESS: function handleProjectDeleteSuccess(projectId) {
    projectId = projectId.projectId;
    map.delete(projectId);
    set.delete(projectId);
    map1.delete(projectId);
    map3.delete(projectId);
    map4.delete(projectId);
    map5.delete(projectId);
    map6.delete(projectId);
    set1.delete(projectId);
  },
});
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/publish/ConjurePublishStatusStore.tsx");

export default conjurePublishStatusStore;
export function samePreviewBot(hasBotSurface, hasBotSurface2) {
  closure_0 = hasBotSurface2;
  let tmp = hasBotSurface === hasBotSurface2;
  if (!tmp) {
    let tmp3 = null != hasBotSurface && null != hasBotSurface2;
    if (tmp3) {
      let everyResult =
        hasBotSurface.hasBotSurface === hasBotSurface2.hasBotSurface &&
        hasBotSurface.commands.length === hasBotSurface2.commands.length;
      if (everyResult) {
        const commands = hasBotSurface.commands;
        everyResult = commands.every(
          (type, index) =>
            type.type === previewBot.commands[index].type &&
            type.name === previewBot.commands[index].name &&
            type.description === previewBot.commands[index].description &&
            type.dmCapable === previewBot.commands[index].dmCapable,
        );
      }
      tmp3 = everyResult;
    }
    tmp = tmp3;
  }
  return tmp;
}
