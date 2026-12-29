// discord_app/modules/conjure/share/native/conjureProjectLinkCard.tsx
import ConjureProjectTypes from "../../projects/ConjureProjectTypes.tsx";
import useAuthorWithProcessedColor from "../../../messages/native/renderer/system_messages/useAuthorWithProcessedColor.tsx";
import enhanced_role_colors_EnhancedRoleColorUtils from "../../../premium/enhanced_role_colors/native/EnhancedRoleColorUtils.tsx";
import createDisplayNameStylesMobile from "../../../display_name_styles/native/createDisplayNameStylesMobile.tsx";
import ConjureMobileExperiment from "../../experiments/ConjureMobileExperiment.tsx";
import conjureShareApplicationDefault from "../conjureShareApplication.tsx";
import conjureSharedProjectSurfaces from "../conjureSharedProjectSurfaces.tsx";
import _objectWithoutProperties from "../../../../../_runtime/metro/00109__objectWithoutProperties.js";
import AccessibilityStore from "../../../a11y/AccessibilityStore.tsx";
import ApplicationStore from "../../../applications/ApplicationStore.tsx";
import ChannelStore from "../../../../stores/ChannelStore.tsx";
import UserStore from "../../../../stores/UserStore.tsx";
import ConjureProjectStore from "../../projects/ConjureProjectStore.tsx";
import ConjureSharedProjectStore from "../ConjureSharedProjectStore.tsx";

require = fn;
function readConjureProjectLinkCard(applicationId, ticket, memo2) {
  const status = ConjureSharedProjectStore.getStatus(applicationId, ticket);
  if (null != status) {
    if ("loading" !== status.type) {
      if ("unavailable" !== status.type) {
        if ("no_access" !== status.type) {
          if ("expired" !== status.type) {
            const application = ApplicationStore.getApplication(applicationId);
            if (null == application) {
              return null;
            } else if ("info_only" === status.type) {
              const obj2 = { type: "info_only", application };
              return obj2;
            } else {
              const project = ConjureProjectStore.getProject(status.projectId);
              if (null == project) {
                return null;
              } else {
                const owner_user_id = project.owner_user_id;
                const conjureOriginalOwnerId = ConjureProjectTypes.getConjureOriginalOwnerId(project);
                const user = UserStore.getUser(owner_user_id);
                let user1 = null;
                if (null != conjureOriginalOwnerId) {
                  user1 = UserStore.getUser(conjureOriginalOwnerId);
                }
                const obj = {
                  type: "ready",
                  application: conjureShareApplicationDefault(application, project),
                  ownerId: owner_user_id,
                  originalOwnerId: conjureOriginalOwnerId,
                  creator: null,
                  originalCreator: null,
                  originalCreatorAvatarUrl: null,
                  creatorAvatarUrl: null,
                  isPersonal: null,
                  primaryType: null,
                  canRemix: null,
                };
                let tmp5 = null;
                if (null != user) {
                  ({ guildId, channelId } = memo2);
                  const roleStyle = AccessibilityStore.roleStyle;
                  const userAuthorWithProcessedColor = useAuthorWithProcessedColor.getUserAuthorWithProcessedColor(
                    user,
                    ChannelStore.getChannel(channelId),
                  );
                  const colorString = userAuthorWithProcessedColor.colorString;
                  const obj3 = { name: userAuthorWithProcessedColor.nick, onClick: null };
                  const obj4 = {
                    action: "bindUserMenu",
                    userId: user.id,
                    linkColor: null,
                    roleColor: null,
                    roleColors: null,
                    shouldShowRoleDot: null,
                    messageChannelId: null,
                    fontId: null,
                  };
                  let tmp9 = null;
                  if ("username" === roleStyle) {
                    tmp9 = colorString;
                  }
                  obj4.linkColor = tmp9;
                  obj4.roleColor = colorString;
                  let colorStrings = null;
                  if ("hidden" !== roleStyle) {
                    colorStrings = null;
                    if (tmp24Result8.isNativeMessageEligibleForEnhancedRoleColors(guildId, user.id)) {
                      colorStrings = userAuthorWithProcessedColor.colorStrings;
                    }
                    tmp24Result8 = enhanced_role_colors_EnhancedRoleColorUtils;
                  }
                  obj4.roleColors = colorStrings;
                  obj4.shouldShowRoleDot = "dot" === roleStyle && null != colorString;
                  obj4.messageChannelId = channelId;
                  const tmp24Result = useAuthorWithProcessedColor;
                  obj4.fontId = createDisplayNameStylesMobile.getDisplayNameFontIdForMobileUser(user, guildId);
                  obj3.onClick = obj4;
                  tmp5 = obj3;
                  const tmp24Result9 = createDisplayNameStylesMobile;
                }
                obj.creator = tmp5;
                let tmp11 = null;
                if (null != user1) {
                  ({ guildId: guildId2, channelId: channelId2 } = memo2);
                  const roleStyle2 = AccessibilityStore.roleStyle;
                  const userAuthorWithProcessedColor1 = useAuthorWithProcessedColor.getUserAuthorWithProcessedColor(
                    user1,
                    ChannelStore.getChannel(channelId2),
                  );
                  const colorString2 = userAuthorWithProcessedColor1.colorString;
                  const obj5 = { name: userAuthorWithProcessedColor1.nick, onClick: null };
                  const obj6 = {
                    action: "bindUserMenu",
                    userId: user1.id,
                    linkColor: null,
                    roleColor: null,
                    roleColors: null,
                    shouldShowRoleDot: null,
                    messageChannelId: null,
                    fontId: null,
                  };
                  let tmp15 = null;
                  if ("username" === roleStyle2) {
                    tmp15 = colorString2;
                  }
                  obj6.linkColor = tmp15;
                  obj6.roleColor = colorString2;
                  let colorStrings1 = null;
                  if ("hidden" !== roleStyle2) {
                    colorStrings1 = null;
                    if (tmp24Result11.isNativeMessageEligibleForEnhancedRoleColors(guildId2, user1.id)) {
                      colorStrings1 = userAuthorWithProcessedColor1.colorStrings;
                    }
                    tmp24Result11 = enhanced_role_colors_EnhancedRoleColorUtils;
                  }
                  obj6.roleColors = colorStrings1;
                  obj6.shouldShowRoleDot = "dot" === roleStyle2 && null != colorString2;
                  obj6.messageChannelId = channelId2;
                  const tmp24Result10 = useAuthorWithProcessedColor;
                  obj6.fontId = createDisplayNameStylesMobile.getDisplayNameFontIdForMobileUser(user1, guildId2);
                  obj5.onClick = obj6;
                  tmp11 = obj5;
                  const tmp24Result12 = createDisplayNameStylesMobile;
                }
                obj.originalCreator = tmp11;
                let avatarURL;
                if (user1 != null) {
                  avatarURL = user1.getAvatarURL(memo2.guildId, 48);
                }
                if (avatarURL == null) {
                  avatarURL = null;
                }
                obj.originalCreatorAvatarUrl = avatarURL;
                let avatarURL1;
                if (user != null) {
                  avatarURL1 = user.getAvatarURL(memo2.guildId, 72);
                }
                if (avatarURL1 == null) {
                  avatarURL1 = null;
                }
                obj.creatorAvatarUrl = avatarURL1;
                obj.isPersonal = "user" === project.install_scope;
                let supported_surfaces = project.supported_surfaces;
                if (supported_surfaces == null) {
                  supported_surfaces = [];
                }
                obj.primaryType = conjureSharedProjectSurfaces.conjureSharedProjectPrimaryType(supported_surfaces);
                let ticketValid = status.ticketValid;
                if (!ticketValid) {
                  ticketValid = canRemixProject(project);
                }
                if (ticketValid) {
                  ticketValid = ConjureMobileExperiment.isConjureMobileEnabled("ConjureProjectLinkCard");
                  const tmp24Result14 = ConjureMobileExperiment;
                }
                obj.canRemix = ticketValid;
                return obj;
              }
            }
          }
        }
        const obj7 = { type: status.type };
        return obj7;
      }
    }
  }
  return null;
}
let closure_3 = ["application"];
const canRemixProject = fn(5552).canRemixProject;
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/share/native/conjureProjectLinkCard.tsx");

export { readConjureProjectLinkCard };
export function conjureProjectLinkCardKey(applicationId, ticket, memo2) {
  const tmp = readConjureProjectLinkCard(applicationId, ticket, memo2);
  if (null == tmp) {
    return "";
  } else {
    if ("no_access" !== tmp.type) {
      if ("expired" !== tmp.type) {
        const _JSON = JSON;
        const obj = {};
        ({ name, description, icon, coverImage } = tmp.application);
        const merged = Object.assign(_objectWithoutProperties(tmp, closure_3));
        items = [name, description, icon, coverImage];
        obj.application = items;
        return JSON.stringify(obj);
      }
    }
    return tmp.type;
  }
}
