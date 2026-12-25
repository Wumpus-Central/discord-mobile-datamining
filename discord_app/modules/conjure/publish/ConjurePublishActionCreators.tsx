// discord_app/modules/conjure/publish/ConjurePublishActionCreators.tsx
import DispatcherDefault from "../../../Dispatcher.tsx";
import ConjureActionCreators from "../projects/ConjureActionCreators.tsx";
import ApplicationWidgetConfigActions from "../../application_widget/ApplicationWidgetConfigActions.tsx";
import UserApplicationIdentityActionCreatorsDefault from "../../user_application_identity/UserApplicationIdentityActionCreators.tsx";
import ConjureAnalytics from "../shared/ConjureAnalytics.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import ApplicationWidgetConfigStore from "../../application_widget/ApplicationWidgetConfigStore.tsx";
import FramesStore from "../../frames/FramesStore.tsx";
import UserStore from "../../../stores/UserStore.tsx";
import ConjureProjectStore from "../projects/ConjureProjectStore.tsx";
import ConjurePublishStatusStore from "ConjurePublishStatusStore.tsx";

require = fn;
function unpublishProject() {
  const self = this;
  const apply = closure_11.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_11 = async function _unpublishProject(arg0) {
  if (c7 === 2) {
    c7 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp7 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      const obj2 = { value, done: true };
      return obj2;
    } else {
      return { value: "JSON", done: null };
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
          closure_3 = tmp3;
          closure_2 = tmp5;
          closure_130_1 = undefined;
          closure_130_2 = undefined;
          closure_130_3 = undefined;
          closure_130_0 = closure_0;
          ({ guildId: closure_130_1, alsoRemovePreviewBot: closure_130_2, deleteChannels: closure_130_3 } = closure_1);
          c6 = 1;
          c7 = 1;
          return { value: "formatToPlainString", done: true };
        }
      } else if (1 === tmp8) {
        if (arg0 === 1) {
          c7 = 3;
          throw value;
        } else if (arg0 === 2) {
          c7 = 3;
          const obj6 = { value, done: true };
          return obj6;
        } else {
          c5 = 1;
          const HTTP = closure_131_0(closure_131_2[8]).HTTP;
          const request = {
            url: closure_131_9.CONJURE_PROJECT_UNPUBLISH(closure_130_0),
            body: null,
            rejectWithError: false,
          };
          const obj7 = {
            guild_id: closure_130_1,
            also_remove_preview_bot: closure_130_2,
            delete_channels: closure_130_3,
          };
          request.body = obj7;
          c6 = 3;
          c7 = 1;
          const obj8 = { value: HTTP.post(request), done: false };
          return obj8;
        }
      } else if (2 === tmp8) {
        c5 = 0;
        const result = closure_131_0(closure_131_2[9]).refreshConjureInstallState(closure_130_0);
        throw closure_4;
      } else if (arg0 === 1) {
        c7 = 3;
        throw value;
      } else if (arg0 === 2) {
        c5 = 0;
        const result1 = closure_131_0(closure_131_2[9]).refreshConjureInstallState(closure_130_0);
        c7 = 3;
        const obj9 = { value, done: true };
        return obj9;
      } else {
        c5 = 0;
        const result2 = closure_131_0(closure_131_2[9]).refreshConjureInstallState(closure_130_0);
        c7 = 3;
        const obj10 = { value, done: true };
        return obj10;
      }
    } catch (tmp31) {
      closure_4 = tmp31;
      if (tmp4 === c5) {
        c7 = tmp2;
        throw tmp31;
      } else {
        c6 = tmp;
      }
    }
  }
};
let closure_12 = async function _unpublishLiveApp(arg0) {
  if (c4 === 2) {
    c4 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp5 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      const obj2 = { value, done: true };
      return obj2;
    } else {
      return { value: "JSON", done: null };
    }
  } else {
    try {
      c4 = 2;
      if (0 === c3) {
        if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 3;
          const obj4 = { value, done: true };
          return obj4;
        } else {
          closure_2 = tmp2;
          closure_1 = tmp3;
          closure_129_0 = undefined;
          closure_129_1 = undefined;
          let publishStatus;
          closure_129_3 = undefined;
          const id = _require.id;
          closure_129_0 = id;
          if ("guild" === _require.install_scope) {
            let obj5 = { alsoRemovePreviewBot: false };
          } else {
            obj5 = {};
          }
          unpublishProject(id, obj5).catch(() => null);
          c3 = 1;
          c4 = 1;
          const promise2 = unpublishProject(id, obj5);
        }
      } else if (arg0 === 1) {
        c4 = 3;
        throw value;
      } else if (arg0 === 2) {
        c4 = 3;
        const obj6 = { value, done: true };
        return obj6;
      } else {
        closure_129_1 = value;
        let ok;
        if (closure_129_1 != null) {
          ok = closure_129_1.ok;
        }
        if (true !== ok) {
          c4 = 3;
          return { value: false, done: true };
        } else {
          publishStatus = closure_130_8.getPublishStatus(closure_129_0);
          if (null != publishStatus) {
            const obj7 = {
              type: "CONJURE_PROJECT_PUBLISH_STATUS_UPDATE",
              projectId: closure_129_0,
              publishState: "not_live",
              surface: publishStatus.surface,
              previewAppChannels: publishStatus.previewAppChannels,
              previewDevicePermissions: publishStatus.previewDevicePermissions,
              views: null,
            };
            let tmp12 = null;
            if (null != publishStatus.views) {
              const obj = {};
              const merged = Object.assign(publishStatus.views);
              const obj9 = { activity: null, voiceChannel: null, appChannels: [] };
              obj.mounts = obj9;
              obj.placed = false;
              obj.missingViews = [];
              tmp12 = obj;
            }
            obj7.views = tmp12;
            closure_130_1(closure_130_2[10]).dispatch(obj7);
            const obj8 = closure_130_1(closure_130_2[10]);
          }
          const currentUser = closure_130_6.getCurrentUser();
          let id1;
          if (currentUser != null) {
            id1 = currentUser.id;
          }
          closure_129_3 = id1;
          if (null != closure_129_3) {
            const profile = closure_130_0(closure_130_2[11]).fetchProfile(closure_129_3);
            profile.catch(() => {});
            const obj3 = closure_130_0(closure_130_2[11]);
          }
          c4 = 3;
          return { value: true, done: true };
        }
      }
    } catch (tmp28) {
      c4 = tmp;
      throw tmp28;
    }
  }
};
let closure_13 = async function _refreshPublishedProject(arg0, arg1) {
  closure_0 = arg0;
  let isPreview = arg1;
  c5 = 0;
  c6 = 0;
  let iter = (async (arg0, value) => {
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
        return { value: "JSON", done: null };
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
            const obj8 = { value, done: true };
            return obj8;
          } else {
            closure_4 = tmp5;
            closure_3 = tmp2;
            let isPreview2;
            closure_131_0 = closure_0;
            isPreview2 = isPreview.isPreview;
            let project;
            closure_131_3 = undefined;
            closure_131_4 = undefined;
            closure_131_5 = undefined;
            closure_131_6 = undefined;
            let body;
            let project2;
            let share_links_enabled;
            closure_131_10 = undefined;
            closure_131_11 = undefined;
            c5 = 1;
            c6 = 1;
            return { value: "formatToPlainString", done: true };
          }
        } else if (1 === tmp5) {
          if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 3;
            const obj9 = { value, done: true };
            return obj9;
          } else {
            project = closure_132_7.getProject(closure_131_0);
            if (null == project) {
              closure_131_3 = null;
              let someResult = !isPreview2;
              if (isPreview2) {
                const allFrames = closure_132_5.getAllFrames();
                someResult = allFrames.some((applicationId) => applicationId.applicationId === closure_1_3);
              }
              closure_131_4 = someResult;
              let tmp78 = null;
              if (null != closure_131_3) {
                tmp78 = closure_132_14(closure_131_3, isPreview2, closure_131_4);
              }
              closure_131_5 = tmp78;
              closure_132_0(closure_132_2[12]).ignoreErrors(closure_131_5);
              const obj13 = closure_132_0(closure_132_2[12]);
              c5 = 2;
              c6 = 1;
              const obj10 = {
                value: closure_132_0(closure_132_2[13]).queueConjureProjectSave(closure_131_0, () =>
                  closure_0(c2[9]).getProject(closure_1_0),
                ),
                done: false,
              };
              return obj10;
            } else if (isPreview2) {
              let application_id2 = tmp68.preview_application_id;
            } else {
              application_id2 = tmp68.application_id;
            }
          }
        } else {
          if (2 === tmp5) {
            if (arg0 === 1) {
              c6 = 3;
              throw value;
            } else if (arg0 === 2) {
              c6 = 3;
              const obj11 = { value, done: true };
              return obj11;
            } else {
              closure_131_6 = value;
              body = closure_131_6.body;
              project2 = body.project;
              share_links_enabled = body.share_links_enabled;
              const ok = closure_131_6.ok;
              let isExternalAppProjectResult = !ok;
              if (ok) {
                isExternalAppProjectResult = !closure_132_0(closure_132_2[14]).isFullConjureProjectRecord(project2);
                const obj3 = closure_132_0(closure_132_2[14]);
              }
              if (!isExternalAppProjectResult) {
                isExternalAppProjectResult = closure_132_0(closure_132_2[14]).isExternalAppProject(project2);
                const obj4 = closure_132_0(closure_132_2[14]);
              }
              if (!isExternalAppProjectResult) {
                const isProjectPublicResult = closure_132_0(closure_132_2[14]).isProjectPublic(project2);
                let tmp23 = !isProjectPublicResult;
                if (!isProjectPublicResult) {
                  tmp23 = true !== share_links_enabled;
                }
                isExternalAppProjectResult = tmp23;
                const obj5 = closure_132_0(closure_132_2[14]);
              }
              if (!isExternalAppProjectResult) {
                let usesPreviewAppResult = isPreview2;
                if (isPreview2) {
                  usesPreviewAppResult = closure_132_0(closure_132_2[14]).usesPreviewApp(project2);
                  const obj6 = closure_132_0(closure_132_2[14]);
                }
                if (usesPreviewAppResult) {
                  const supported_surfaces = project2.supported_surfaces;
                  let length;
                  if (supported_surfaces != null) {
                    length = supported_surfaces.length;
                  }
                  c2 = length;
                  if (length == null) {
                    c2 = 0;
                  }
                  usesPreviewAppResult = 0 !== c2;
                }
                isExternalAppProjectResult = usesPreviewAppResult;
              }
              if (!isExternalAppProjectResult) {
                closure_132_0(closure_132_2[15]).prepareShareDemo(closure_131_0);
                const obj7 = closure_132_0(closure_132_2[15]);
              }
              if (isPreview2) {
                application_id = tmp45.preview_application_id;
              } else {
                application_id = tmp45.application_id;
              }
              closure_131_10 = application_id;
              if (null != closure_131_10) {
                if (closure_131_10 === closure_131_3) {
                  if (null != closure_131_5) {
                    c5 = 3;
                    c6 = 1;
                    const obj12 = { value: closure_131_5, done: false };
                    return obj12;
                  }
                }
                let someResult1 = !isPreview2;
                if (isPreview2) {
                  const allFrames1 = closure_132_5.getAllFrames();
                  someResult1 = allFrames1.some((applicationId) => applicationId.applicationId === closure_1_10);
                }
                closure_131_11 = someResult1;
                c5 = 4;
                c6 = 1;
                const obj15 = { value: closure_132_14(closure_131_10, isPreview2, closure_131_11), done: false };
                return obj15;
              }
            }
          } else if (3 === tmp5) {
            if (arg0 === 1) {
              c6 = 3;
              throw value;
            } else if (arg0 === 2) {
              c6 = 3;
              const obj16 = { value, done: true };
              return obj16;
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
          return { value: "JSON", done: null };
        }
      } catch (tmp96) {
        c6 = tmp;
        throw tmp96;
      }
    }
  })();
  iter.next();
  return iter;
};
function refreshPublishedApplication() {
  const self = this;
  const apply = closure_15.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_15 = async function _refreshPublishedApplication() {
  closure_1 = arg1;
  closure_2 = arg2;
  c5 = 0;
  c6 = 0;
  return (async (arg0, value, arg2) => {
    if (c6 === 2) {
      c6 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp4 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj = { value, done: true };
        return obj;
      } else {
        return { value: "JSON", done: null };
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
            const obj2 = { value, done: true };
            return obj2;
          } else {
            closure_4 = tmp2;
            closure_3 = tmp5;
            closure_131_0 = applicationId;
            closure_131_1 = closure_1;
            closure_131_2 = closure_2;
            closure_131_3 = undefined;
            const obj3 = { type: "APPLICATION_COMMAND_INDEX_APPLICATION_STALE", applicationId };
            DispatcherDefault.dispatch(obj3);
            items = [ConjureActionCreators.fetchConjureApplication(applicationId)];
            const widgetConfigs = ApplicationWidgetConfigActions.fetchWidgetConfigs(applicationId, { force: true });
            items[1] = widgetConfigs.catch(() => {});
            c5 = 1;
            c6 = 1;
            const obj4 = { value: Promise.all(items), done: false };
            return obj4;
          }
        } else if (arg0 === 1) {
          c6 = 3;
          throw value;
        } else if (arg0 === 2) {
          c6 = 3;
          const obj5 = { value, done: true };
          return obj5;
        } else {
          if (closure_131_2) {
            if (closure_131_1) {
              const result = closure_132_0(closure_132_2[17]).reloadAppFramesAfterDeploy(closure_131_0);
              const tmp8Result = closure_132_0(closure_132_2[17]);
            } else {
              const result1 = closure_132_0(closure_132_2[18]).reloadConjureAppFrames(closure_131_0, {
                refresh: true,
                excludeLiveOverlay: true,
              });
              const tmp8Result2 = closure_132_0(closure_132_2[18]);
            }
          }
          const currentUser = closure_132_6.getCurrentUser();
          let id;
          if (currentUser != null) {
            id = currentUser.id;
          }
          closure_131_3 = id;
          let tmp21 = null != closure_131_3;
          if (tmp21) {
            tmp21 = null != closure_132_4.getConfig(closure_131_0);
          }
          if (tmp21) {
            (function refreshUserApplicationIdentities() {
              const self = this;
              const apply = closure_1_16.apply;
              if (typeof apply === "unknown") {
                let applyArgumentsResult = HermesBuiltin.applyArguments(self);
              } else {
                applyArgumentsResult = apply(self, arguments);
              }
              return applyArgumentsResult;
            })(closure_131_3);
          }
          c6 = 3;
          return { value: "JSON", done: null };
        }
      } catch (tmp29) {
        c6 = tmp;
        throw tmp29;
      }
    }
  })();
};
let closure_16 = async function _refreshUserApplicationIdentities(arg0) {
  await UserApplicationIdentityActionCreatorsDefault.fetchUserApplicationIdentitiesWithProfiles(closure_0);
  if (1 === tmp6) {
    c3 = 0;
    c1 = 3;
  } else if (arg0 === 1) {
    c1 = 3;
    throw value;
  } else if (arg0 !== 2) {
    c3 = 0;
  }
  return value;
};
const Endpoints = fn(1071).Endpoints;
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/publish/ConjurePublishActionCreators.tsx");

export function trackPublishFailed(projectId, message, isPreview) {
  const obj2 = {
    location: "publish",
    code: ConjureAnalytics.ConjureErrorCodes.PUBLISH_FAILED,
    message: null,
    details: null,
    isPreview: null,
  };
  let str = "";
  if (isPreview) {
    str = "-preview";
  }
  obj2.message = "publish" + str + " failed";
  obj2.details = message;
  obj2.isPreview = isPreview;
  ConjureAnalytics.trackConjureErrored(projectId, obj2);
}
export { unpublishProject };
export function unpublishLiveApp() {
  const self = this;
  const apply = closure_12.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function refreshPublishedProject() {
  const self = this;
  const apply = closure_13.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function refreshPreviewApplication(prop) {
  return refreshPublishedApplication(prop, true, false);
}
