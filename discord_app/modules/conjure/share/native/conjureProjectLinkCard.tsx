// discord_app/modules/conjure/share/native/conjureProjectLinkCard.tsx
import useMessageAuthor from "../../../messages/useMessageAuthor.tsx";
import ConjureMobileExperiment from "../../experiments/ConjureMobileExperiment.tsx";
import conjureShareApplicationDefault from "../conjureShareApplication.tsx";
import conjureSharedProjectSurfaces from "../conjureSharedProjectSurfaces.tsx";
import _objectWithoutProperties from "../../../../../_runtime/metro/00109__objectWithoutProperties.js";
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
                const obj2 = {
                  type: "ready",
                  application: conjureShareApplicationDefault(application, project),
                  ownerId: owner_user_id,
                  creatorName: null,
                  creatorAvatarUrl: null,
                  projectTypes: null,
                  canRemix: null,
                  canMakeYourOwn: null,
                };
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
let closure_3 = ["application"];
const canRemixProject = fn(5495).canRemixProject;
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
        const merged = Object.assign(_objectWithoutProperties(tmp, closure_3));
        items = [name, description, icon, coverImage];
        obj.application = items;
        return JSON.stringify(obj);
      }
    }
    return tmp.type;
  }
}
