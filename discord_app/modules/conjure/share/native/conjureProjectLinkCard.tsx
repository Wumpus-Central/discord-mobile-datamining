// === Module 11721: conjureProjectLinkCard ===

// Module 11721 (conjureProjectLinkCard)
import useMessageAuthor from "useMessageAuthor" /* 6518 */;
import ConjureMobileExperiment from "ConjureMobileExperiment" /* 9682 */;
import conjureSharedProjectSurfaces from "conjureSharedProjectSurfaces" /* 11722 */;
import _objectWithoutProperties from "_objectWithoutProperties" /* 109 */;
import ApplicationStore from "ApplicationStore" /* 2169 */;
import ChannelStore from "ChannelStore" /* 5067 */;
import UserStore from "UserStore" /* 1389 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5402 */;
import ConjureSharedProjectStore from "ConjureSharedProjectStore" /* 11720 */;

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
              const obj = { type: "info_only", application };
              return obj;
            } else {
              const project = ConjureProjectStore.getProject(status.projectId);
              if (null == project) {
                return null;
              } else {
                const owner_user_id = project.owner_user_id;
                const user = UserStore.getUser(owner_user_id);
                const result = ConjureMobileExperiment.isConjureMobileEnabled("ConjureProjectLinkCard");
                const obj2 = { type: "ready", application, ownerId: owner_user_id, creatorName: null, creatorAvatarUrl: null, projectTypes: null, canRemix: null, canMakeYourOwn: null };
                let nick = null;
                if (null != user) {
                  nick = useMessageAuthor.getUserAuthor(user, ChannelStore.getChannel(memo2.channelId)).nick;
                  const tmp12Result = useMessageAuthor;
                }
                obj2.creatorName = nick;
                let avatarURL;
                if (user != null) {
                  avatarURL = user.getAvatarURL(memo2.guildId, 72);
                }
                if (avatarURL == null) {
                  avatarURL = null;
                }
                obj2.creatorAvatarUrl = avatarURL;
                let supported_surfaces = project.supported_surfaces;
                if (supported_surfaces == null) {
                  supported_surfaces = [];
                }
                obj2.projectTypes = conjureSharedProjectSurfaces.conjureSharedProjectTypes(supported_surfaces);
                let ticketValid = status.ticketValid;
                if (!ticketValid) {
                  ticketValid = canRemixProject(project);
                }
                if (ticketValid) {
                  ticketValid = result;
                }
                obj2.canRemix = ticketValid;
                obj2.canMakeYourOwn = result;
                return obj2;
              }
            }
          }
        }
        const obj3 = { type: status.type };
        return obj3;
      }
    }
  }
  return null;
}
let closure_2 = ["application"];
const canRemixProject = fn(5402).canRemixProject;
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/share/native/conjureProjectLinkCard.tsx");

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
        const merged = Object.assign(_objectWithoutProperties(tmp, closure_2));
        items = [name, description, icon, coverImage];
        obj.application = items;
        return JSON.stringify(obj);
      }
    }
    return tmp.type;
  }
}