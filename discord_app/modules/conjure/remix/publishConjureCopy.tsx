// discord_app/modules/conjure/remix/publishConjureCopy.tsx
import ConjureActionCreators from "../projects/ConjureActionCreators.tsx";
import openConjureDestination from "../destinations/openConjureDestination.native.tsx";
import conjurePreviewModes from "../preview/conjurePreviewModes.tsx";
import pickPrimaryRemixDestination from "../destinations/pickPrimaryRemixDestination.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import AuthenticationStore from "../../../stores/AuthenticationStore.tsx";
import GuildStore from "../../../stores/GuildStore.tsx";
import PermissionStore from "../../../stores/PermissionStore.tsx";
import ConjureProjectStore from "../projects/ConjureProjectStore.tsx";

require = fn;
function needsInstallConsent(arg0) {
  const integrationStatus = ConjureProjectStore.getIntegrationStatus(arg0);
  const project = ConjureProjectStore.getProject(arg0);
  let install_scope;
  if (project != null) {
    install_scope = project.install_scope;
  }
  if (install_scope == null) {
    install_scope = null;
  }
  const obj2 = {
    installScope: install_scope,
    previewReady: null,
    integrationInstalled: null,
    botPermissionsChanged: null,
  };
  let preview_ready;
  if (integrationStatus != null) {
    preview_ready = integrationStatus.preview_ready;
  }
  obj2.previewReady = true === preview_ready;
  let prop;
  if (integrationStatus != null) {
    prop = integrationStatus.integration_installed;
  }
  if (prop == null) {
    prop = null;
  }
  obj2.integrationInstalled = prop;
  let prop1;
  if (integrationStatus != null) {
    prop1 = integrationStatus.bot_permissions_changed;
  }
  obj2.botPermissionsChanged = true === prop1;
  return conjurePreviewModes.requiresPermissionReview(obj2);
}
function allowConjureRemixPermissions() {
  const self = this;
  const apply = closure_11.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_11 = async function _allowConjureRemixPermissions(arg0) {
  if (c6 === 2) {
    c6 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp6 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      const obj4 = { value, done: true };
      return obj4;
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
          closure_3 = tmp3;
          closure_2 = tmp7;
          closure_130_0 = closure_0;
          closure_130_1 = closure_1;
          closure_130_2 = undefined;
          closure_130_3 = undefined;
          closure_130_4 = undefined;
          c4 = 1;
          c5 = 2;
          c6 = 1;
          const obj7 = { value: ConjureActionCreators.getProject(closure_0), done: false };
          return obj7;
        }
      } else if (1 === tmp7) {
        c4 = 0;
        c6 = 3;
        return { value: false, done: true };
      } else {
        if (2 === tmp7) {
          if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 0;
            c6 = 3;
            const obj8 = { value, done: true };
            return obj8;
          } else {
            closure_130_2 = closure_131_0(closure_131_2[8]).conjurePendingBotPermissions(
              closure_131_7.getIntegrationStatus(closure_130_0),
            );
            closure_130_3 = closure_131_1(closure_131_2[9])(closure_130_1);
            let result = null;
            if (null != closure_130_2) {
              result = null;
              if (null != closure_130_3) {
                result = closure_131_0(closure_131_2[8]).conjureBotPermissionsWithin(closure_130_2, closure_130_3);
                const obj2 = closure_131_0(closure_131_2[8]);
              }
            }
            closure_130_4 = result;
            if (null != closure_130_4) {
              c5 = 3;
              c6 = 1;
              const obj9 = {
                value: closure_131_0(closure_131_2[7]).approveConjureBotPermissions(closure_130_0, closure_130_4),
                done: false,
              };
              return obj9;
            }
            const obj10 = closure_131_0(closure_131_2[8]);
          }
        } else if (arg0 === 1) {
          c6 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 0;
          c6 = 3;
          const obj = { value, done: true };
          return obj;
        }
        c4 = 0;
        c6 = 3;
        return { value: true, done: true };
      }
    } catch (tmp29) {
      if (tmp4 === c4) {
        c6 = tmp2;
        throw tmp29;
      } else {
        c5 = tmp;
      }
    }
  }
};
function waitForPreviewReady(arg0, aborted) {
  closure_0 = arg0;
  closure_1 = aborted;
  let integrationStatus = ConjureProjectStore.getIntegrationStatus(arg0);
  let preview_ready;
  if (integrationStatus != null) {
    preview_ready = integrationStatus.preview_ready;
  }
  if (true === preview_ready) {
    let resolved = Promise.resolve(true);
  } else {
    aborted = undefined;
    if (aborted != null) {
      aborted = aborted.aborted;
    }
    if (true === aborted) {
      resolved = Promise.resolve(false);
    } else {
      resolved = new Promise((arg0) => {
        closure_0 = arg0;
        function check() {
          const integrationStatus = ConjureProjectStore.getIntegrationStatus(closure_0);
          let preview_ready;
          if (integrationStatus != null) {
            preview_ready = integrationStatus.preview_ready;
          }
          if (true === preview_ready) {
            const _clearTimeout = clearTimeout;
            clearTimeout(closure_3);
            ConjureProjectStore.removeChangeListener(check);
            if (check != null) {
              const removed = check.removeEventListener("abort", onAbort);
            }
            closure_0(true);
          }
        }
        function onAbort() {
          clearTimeout(closure_3);
          ConjureProjectStore.removeChangeListener(check);
          if (check != null) {
            const removed = check.removeEventListener("abort", onAbort);
          }
          closure_0(false);
        }
        const timeout = setTimeout(() => {
          const integrationStatus = ConjureProjectStore.getIntegrationStatus(closure_0);
          let preview_ready;
          if (integrationStatus != null) {
            preview_ready = integrationStatus.preview_ready;
          }
          clearTimeout(closure_3);
          ConjureProjectStore.removeChangeListener(check);
          if (check != null) {
            const removed = check.removeEventListener("abort", onAbort);
          }
          closure_0(true === preview_ready);
        }, 45000);
        ConjureProjectStore.addChangeListener(check);
        if (check != null) {
          const listener = check.addEventListener("abort", onAbort, { once: true });
        }
        closure_0 = asyncGeneratorStep(async () => {
          await tmp3(dependencyMap[7]).getProject(tmp3);
          if (1 === tmp7) {
            c2 = 0;
            v2();
            c3 = 3;
          } else if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 !== 2) {
            c2 = 0;
          }
          return value;
        });
        (function refresh() {
          const self = this;
          const apply = closure_0.apply;
          if (typeof apply === "unknown") {
            let applyArgumentsResult = HermesBuiltin.applyArguments(self);
          } else {
            applyArgumentsResult = apply(self, arguments);
          }
          return applyArgumentsResult;
        })();
      });
    }
  }
  return resolved;
}
let closure_13 = async function _publishConjureCopy(arg0) {
  if (c10 === 2) {
    c10 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp11 === 3) {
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
      c10 = 2;
      switch (c9) {
        case 0:
          if (arg0 === 1) {
            c10 = 3;
            throw value;
          } else if (arg0 === 2) {
            c10 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            closure_6 = tmp4;
            closure_5 = tmp9;
            closure_133_0 = closure_0;
            closure_133_1 = closure_1;
            closure_133_2 = closure_2;
            closure_133_3 = asyncGeneratorStep;
            closure_133_4 = undefined;
            let id2;
            closure_133_7 = undefined;
            closure_133_8 = undefined;
            closure_133_6 = function sameAccount() {
              return id.getId() === closure_1_5;
            };
            id2 = id.getId();
            integrationStatus = integrationStatus.getIntegrationStatus(closure_0);
            let preview_ready;
            if (integrationStatus != null) {
              preview_ready = integrationStatus.preview_ready;
            }
            if (true !== preview_ready) {
              if (asyncGeneratorStep != null) {
                const onPreviewWaiting2 = asyncGeneratorStep.onPreviewWaiting;
                if (onPreviewWaiting2 != null) {
                  onPreviewWaiting2(true);
                }
              }
              let signal;
              if (asyncGeneratorStep != null) {
                signal = asyncGeneratorStep.signal;
              }
              c9 = 2;
              c10 = 1;
              const obj4 = { value: waitForPreviewReady(closure_0, signal), done: false };
              return obj4;
            } else {
              c9 = 1;
              c10 = 1;
              const obj6 = { value: closure_134_10(closure_133_0, closure_133_2), done: false };
              return obj6;
            }
          }
          break;
        case 1:
          if (arg0 === 1) {
            c10 = 3;
            throw value;
          } else if (arg0 === 2) {
            c10 = 3;
            const obj8 = { value, done: true };
            return obj8;
          } else {
            if (value) {
              if (closure_133_6()) {
                if (null != obj10.conjurePendingBotPermissions(closure_134_7.getIntegrationStatus(closure_133_0))) {
                  c10 = 3;
                  return { value: null, done: true };
                } else {
                  if (!obj22.approvesConjureProjectPermissions(closure_134_7.getIntegrationStatus(closure_133_0))) {
                    if (closure_134_9(closure_133_0)) {
                      if (closure_133_3 != null) {
                        const onConsentWaiting6 = closure_133_3.onConsentWaiting;
                        if (onConsentWaiting6 != null) {
                          onConsentWaiting6(true);
                        }
                      }
                      c7 = 3;
                      c9 = 6;
                      c10 = 1;
                      const obj9 = {
                        value: closure_134_0(closure_134_2[10]).requestConjureInstallConsent(
                          closure_133_0,
                          closure_133_1,
                        ),
                        done: false,
                      };
                      return obj9;
                    }
                  }
                  c7 = 1;
                  obj22 = closure_134_0(closure_134_2[8]);
                  c9 = 7;
                  c10 = 1;
                  const obj12 = { value: closure_134_0(closure_134_2[11]).publishProject(closure_133_0), done: false };
                  return obj12;
                }
                obj10 = closure_134_0(closure_134_2[8]);
              }
            }
            c10 = 3;
            return { value: null, done: true };
          }
          break;
        case 2:
          if (arg0 === 1) {
            c10 = 3;
            throw value;
          } else if (arg0 === 2) {
            c10 = 3;
            const obj14 = { value, done: true };
            return obj14;
          } else {
            closure_133_7 = value;
            if (closure_133_3 != null) {
              const onPreviewWaiting = closure_133_3.onPreviewWaiting;
              if (onPreviewWaiting != null) {
                onPreviewWaiting(false);
              }
            }
            c10 = 3;
            return { value: null, done: true };
          }
          break;
        case 3:
          c7 = 0;
          closure_133_9 = closure_8;
          const _Error = Error;
          if (closure_133_9 instanceof Error) {
            let message = closure_133_9.message;
          } else {
            const intl = closure_134_0(closure_134_2[13]).intl;
            message = intl.string(closure_134_1(closure_134_2[14]).gMWZeG);
          }
          closure_133_4 = message;
          break;
        case 4:
          c7 = 0;
          if (closure_133_3 != null) {
            const onConsentWaiting5 = closure_133_3.onConsentWaiting;
            if (onConsentWaiting5 != null) {
              onConsentWaiting5(false);
            }
          }
          throw closure_8;
        case 5:
          c7 = 0;
          if (closure_133_3 != null) {
            const onConsentWaiting4 = closure_133_3.onConsentWaiting;
            if (onConsentWaiting4 != null) {
              onConsentWaiting4(false);
            }
          }
          c10 = 3;
          return { value: null, done: true };
        case 6:
          if (arg0 === 1) {
            c10 = 3;
            throw value;
          } else if (arg0 === 2) {
            c7 = 0;
            if (closure_133_3 != null) {
              const onConsentWaiting3 = closure_133_3.onConsentWaiting;
              if (onConsentWaiting3 != null) {
                onConsentWaiting3(false);
              }
            }
            c10 = 3;
            const obj15 = { value, done: true };
            return obj15;
          } else if ("approved" !== value) {
            c7 = 0;
            if (closure_133_3 != null) {
              const onConsentWaiting2 = closure_133_3.onConsentWaiting;
              if (onConsentWaiting2 != null) {
                onConsentWaiting2(false);
              }
            }
            c10 = 3;
            return { value: null, done: true };
          } else {
            c7 = 0;
            if (closure_133_3 != null) {
              const onConsentWaiting = closure_133_3.onConsentWaiting;
              if (onConsentWaiting != null) {
                onConsentWaiting(false);
              }
            }
            c10 = 3;
            return { value: null, done: true };
          }
          break;
        case 7:
          if (arg0 === 1) {
            c10 = 3;
            throw value;
          } else if (arg0 === 2) {
            c7 = 0;
            c10 = 3;
            const obj16 = { value, done: true };
            return obj16;
          } else {
            closure_133_8 = value;
            let tmp17 = null;
            if (true !== closure_133_8.ok) {
              tmp17 = closure_134_1(closure_134_2[12])(closure_133_8);
            }
            closure_133_4 = tmp17;
            c7 = 0;
            if (closure_133_6()) {
              if (null != closure_133_4) {
                const obj17 = {
                  type: "CONJURE_PROJECT_PUBLISH_FAILED",
                  projectId: closure_133_0,
                  message: closure_133_4,
                };
                closure_134_1(closure_134_2[15]).dispatch(obj17);
                c10 = 3;
                return { value: null, done: true };
              } else {
                c7 = 4;
                c9 = 10;
                c10 = 1;
                const obj18 = {
                  value: closure_134_0(closure_134_2[16]).refreshPublishedProject(closure_133_0, { isPreview: false }),
                  done: false,
                };
                return obj18;
              }
            } else {
              c10 = 3;
              return { value: null, done: true };
            }
          }
          break;
        case 8:
          c7 = 0;
          value = {};
          closure_134_0(closure_134_2[10]).waitForAppChannel(closure_133_0, closure_133_1);
          c9 = 9;
          c10 = 1;
          const obj19 = closure_134_0(closure_134_2[10]);
          break;
        case 9:
          if (arg0 === 1) {
            c10 = 3;
            throw value;
          } else if (arg0 === 2) {
            c10 = 3;
            const obj20 = { value, done: true };
            return obj20;
          } else {
            value.appChannelId = value;
            c10 = 3;
            const obj = { value, done: true };
            return obj;
          }
          break;
        default:
          if (arg0 === 1) {
            c10 = 3;
            throw value;
          } else if (arg0 === 2) {
            c7 = 0;
            c10 = 3;
            const obj21 = { value, done: true };
            return obj21;
          } else {
            c7 = 0;
          }
      }
    } catch (tmp123) {
      closure_8 = tmp123;
      if (tmp5 === c7) {
        c10 = tmp3;
        throw tmp123;
      } else if (tmp2 === tmp125) {
        c9 = tmp3;
      } else if (tmp === tmp125) {
        c9 = tmp8;
      } else if (tmp3 === tmp125) {
        c9 = tmp7;
      } else {
        c9 = tmp6;
      }
    }
  }
};
const Permissions = fn(1071).Permissions;
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/remix/publishConjureCopy.tsx");

export { allowConjureRemixPermissions };
export function publishConjureCopy() {
  const self = this;
  const apply = closure_13.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function resolveConjureCopyDestination(projectId, guildId) {
  let tmp = appChannelId;
  if (appChannelId === undefined) {
    tmp = null;
  }
  let guild = null;
  const project = ConjureProjectStore.getProject(projectId);
  if (null != guildId) {
    guild = GuildStore.getGuild(guildId);
  }
  let canResult = null != guild;
  if (canResult) {
    canResult = PermissionStore.can(Permissions.MANAGE_GUILD, guild);
  }
  const obj2 = { project, guildId, appChannelId: tmp, canManageGuild: canResult, canOpenOverlay: null };
  const obj = pickPrimaryRemixDestination;
  obj2.canOpenOverlay = openConjureDestination.canOpenConjureOverlay();
  return obj.pickPrimaryRemixDestination(obj2);
}
