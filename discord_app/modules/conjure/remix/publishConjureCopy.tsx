// discord_app/modules/conjure/remix/publishConjureCopy.tsx
import router_utils from "../../routing/router_utils.tsx";
import ConjureActionCreators from "../projects/ConjureActionCreators.tsx";
import transitionToGuild from "../../routing/transitionToGuild.native.tsx";
import useConjureCopyWidgetSetup from "useConjureCopyWidgetSetup.tsx";
import conjurePreviewModes from "../preview/conjurePreviewModes.tsx";
import ConjureServerWidgetActionCreators from "../server_widgets/ConjureServerWidgetActionCreators.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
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
  const apply = closure_8.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_8 = async function _allowConjureRemixPermissions(arg0) {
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
            closure_130_2 = closure_131_0(closure_131_2[5]).conjurePendingBotPermissions(
              closure_131_4.getIntegrationStatus(closure_130_0),
            );
            closure_130_3 = closure_131_1(closure_131_2[6])(closure_130_1);
            let result = null;
            if (null != closure_130_2) {
              result = null;
              if (null != closure_130_3) {
                result = closure_131_0(closure_131_2[5]).conjureBotPermissionsWithin(closure_130_2, closure_130_3);
                const obj2 = closure_131_0(closure_131_2[5]);
              }
            }
            closure_130_4 = result;
            if (null != closure_130_4) {
              c5 = 3;
              c6 = 1;
              const obj9 = {
                value: closure_131_0(closure_131_2[4]).approveConjureBotPermissions(closure_130_0, closure_130_4),
                done: false,
              };
              return obj9;
            }
            const obj10 = closure_131_0(closure_131_2[5]);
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
let closure_9 = async function _publishConjureCopy(arg0) {
  if (c9 === 2) {
    c9 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp8 === 3) {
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
          closure_5 = tmp4;
          closure_4 = tmp9;
          closure_132_0 = closure_0;
          closure_132_1 = closure_1;
          closure_132_2 = undefined;
          closure_132_3 = undefined;
          integrationStatus = integrationStatus.getIntegrationStatus(closure_0);
          let preview_ready;
          if (integrationStatus != null) {
            preview_ready = integrationStatus.preview_ready;
          }
          if (true !== preview_ready) {
            c9 = 3;
            return { value: null, done: true };
          } else {
            c8 = 1;
            c9 = 1;
            const obj5 = { value: allowConjureRemixPermissions(closure_0, closure_2), done: false };
            return obj5;
          }
        }
      } else {
        if (1 === tmp9) {
          if (arg0 === 1) {
            c9 = 3;
            throw value;
          } else if (arg0 === 2) {
            c9 = 3;
            const obj6 = { value, done: true };
            return obj6;
          } else if (value) {
            if (null != obj11.conjurePendingBotPermissions(closure_133_4.getIntegrationStatus(closure_132_0))) {
              c9 = 3;
              return { value: null, done: true };
            } else {
              if (!obj20.approvesConjureProjectPermissions(closure_133_4.getIntegrationStatus(closure_132_0))) {
                if (closure_133_6(closure_132_0)) {
                  c6 = 1;
                  c8 = 4;
                  c9 = 1;
                  const obj8 = {
                    value: closure_133_0(closure_133_2[7]).requestConjureInstallConsent(closure_132_0, closure_132_1),
                    done: false,
                  };
                  return obj8;
                }
              }
              obj20 = closure_133_0(closure_133_2[5]);
            }
            obj11 = closure_133_0(closure_133_2[5]);
          } else {
            c9 = 3;
            return { value: null, done: true };
          }
        } else if (2 === tmp9) {
          c6 = 0;
          c9 = 3;
          return { value: null, done: true };
        } else if (3 === tmp9) {
          c6 = 0;
          closure_132_4 = closure_7;
          const _Error = Error;
          if (closure_132_4 instanceof Error) {
            let message = closure_132_4.message;
          } else {
            const intl = closure_133_0(closure_133_2[10]).intl;
            message = intl.string(closure_133_1(closure_133_2[11]).gMWZeG);
          }
          closure_132_2 = message;
        } else if (4 === tmp9) {
          if (arg0 === 1) {
            c9 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 0;
            c9 = 3;
            const obj10 = { value, done: true };
            return obj10;
          } else if ("approved" !== value) {
            c6 = 0;
            c9 = 3;
            return { value: null, done: true };
          } else {
            c6 = 0;
            if (closure_133_6(closure_132_0)) {
              c9 = 3;
              return { value: null, done: true };
            }
          }
        } else if (5 === tmp9) {
          if (arg0 === 1) {
            c9 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 0;
            c9 = 3;
            const obj13 = { value, done: true };
            return obj13;
          } else {
            closure_132_3 = value;
            let tmp21 = null;
            if (true !== closure_132_3.ok) {
              tmp21 = closure_133_1(closure_133_2[9])(closure_132_3);
            }
            closure_132_2 = tmp21;
            c6 = 0;
            if (null != closure_132_2) {
              const obj15 = {
                type: "CONJURE_PROJECT_PUBLISH_FAILED",
                projectId: closure_132_0,
                message: closure_132_2,
              };
              closure_133_1(closure_133_2[12]).dispatch(obj15);
              c9 = 3;
              return { value: null, done: true };
            } else {
              c6 = 3;
              c8 = 8;
              c9 = 1;
              const obj16 = {
                value: closure_133_0(closure_133_2[13]).refreshPublishedProject(closure_132_0, { isPreview: false }),
                done: false,
              };
              return obj16;
            }
          }
        } else {
          if (6 === tmp9) {
            c6 = 0;
            value = {};
            closure_133_0(closure_133_2[7]).waitForAppChannel(closure_132_0, closure_132_1);
            c8 = 7;
            c9 = 1;
            const obj4 = closure_133_0(closure_133_2[7]);
          } else if (7 === tmp9) {
            if (arg0 === 1) {
              c9 = 3;
              throw value;
            } else if (arg0 === 2) {
              c9 = 3;
              const obj17 = { value, done: true };
              return obj17;
            } else {
              value.appChannelId = value;
              c9 = 3;
              const obj18 = { value, done: true };
              return obj18;
            }
          } else if (arg0 === 1) {
            c9 = 3;
            throw value;
          } else if (arg0 !== 2) {
            c6 = 0;
          }
          c6 = 0;
          c9 = 3;
          const obj = { value, done: true };
          return obj;
        }
        c6 = 2;
        c8 = 5;
        c9 = 1;
        const obj19 = { value: closure_133_0(closure_133_2[8]).publishProject(closure_132_0), done: false };
        return obj19;
      }
    } catch (tmp81) {
      closure_7 = tmp81;
      if (tmp5 === c6) {
        c9 = tmp3;
        throw tmp81;
      } else if (tmp2 === tmp83) {
        c8 = tmp;
      } else if (tmp === tmp83) {
        c8 = tmp3;
      } else {
        c8 = tmp6;
      }
    }
  }
};
const Routes = fn(1071).Routes;
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/remix/publishConjureCopy.tsx");

export { allowConjureRemixPermissions };
export function publishConjureCopy() {
  const self = this;
  const apply = closure_9.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function openConjureCopy(projectId, guildId, appChannelId, openOwnProfileWidgets) {
  if (null != appChannelId) {
    router_utils.transitionTo(Routes.CHANNEL(guildId, appChannelId));
  } else {
    transitionToGuild.transitionToGuild(guildId);
    if (obj2.hasProfileWidget(ConjureProjectStore.getProject(projectId))) {
      const conjureServerProfileWidgets = ConjureServerWidgetActionCreators.fetchConjureServerProfileWidgets();
      openOwnProfileWidgets(guildId);
      const tmp2Result = ConjureServerWidgetActionCreators;
    }
    obj2 = useConjureCopyWidgetSetup;
  }
}
