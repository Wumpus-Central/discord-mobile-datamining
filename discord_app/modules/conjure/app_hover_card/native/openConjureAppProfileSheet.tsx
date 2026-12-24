// discord_app/modules/conjure/app_hover_card/native/openConjureAppProfileSheet.tsx
import asyncRequireImpl from "../../../../../_runtime/02128_asyncRequireImpl.js";
import utils_FunctionUtils from "../../../../../discord_common/js/shared/utils/FunctionUtils.tsx";
import ActionSheetActionCreatorsDefault from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
import ApplicationStore from "../../../applications/ApplicationStore.tsx";
import SelectedChannelStore from "../../../../stores/SelectedChannelStore.tsx";
import ConjureProjectStore from "../../projects/ConjureProjectStore.tsx";
import ConjureSharedProjectStore from "../../share/ConjureSharedProjectStore.tsx";

require = fn;
function openSheet(applicationId, guildId, ticket, channelId) {
  ActionSheetActionCreatorsDefault.openLazy(asyncRequireImpl(12835, dependencyMap.paths), ConjureAppProfileSheet, {
    applicationId,
    guildId,
    channelId,
    ticket,
  });
}
let closure_10 = async function _openLiveOrSheet(arg0) {
  if (c10 === 2) {
    c10 = 3;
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
      c10 = 2;
      if (0 === c9) {
        if (arg0 === 1) {
          c10 = 3;
          throw value;
        } else if (arg0 === 2) {
          c10 = 3;
          const obj3 = { value, done: true };
          return obj3;
        } else {
          closure_8 = tmp2;
          closure_7 = tmp3;
          closure_135_0 = closure_0;
          closure_135_1 = closure_1;
          closure_135_2 = closure_2;
          closure_135_3 = closure_3;
          closure_135_4 = closure_4;
          closure_135_5 = undefined;
          let channelId2 = closure_4;
          if (closure_4 == null) {
            channelId2 = channelId.getChannelId();
          }
          c5 = channelId2;
          if (channelId2 == null) {
            c5 = null;
          }
          closure_135_5 = c5;
          c9 = 1;
          c10 = 1;
          const obj4 = { value: require("asyncRequireImpl")(paths[8], paths.paths), done: false };
          return obj4;
        }
      } else if (arg0 === 1) {
        c10 = 3;
        throw value;
      } else if (arg0 === 2) {
        c10 = 3;
        const obj5 = { value, done: true };
        return obj5;
      } else {
        const obj = { guildId: closure_135_2, channelId: closure_135_5 };
        if (!value.openConjureSharedProjectFrame(closure_135_0, closure_135_1, obj)) {
          closure_136_9(closure_135_1.id, closure_135_2, closure_135_3, closure_135_4);
        }
        c10 = 3;
        return { value: "JSON", done: null };
      }
    } catch (tmp25) {
      c10 = tmp;
      throw tmp25;
    }
  }
};
const ConjureAppProfileSheet = "ConjureAppProfileSheet";
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/app_hover_card/native/openConjureAppProfileSheet.tsx");

export default function openConjureAppProfileSheet(applicationId, guildId, ticket, channelId) {
  const status = ConjureSharedProjectStore.getStatus(applicationId, ticket);
  let type;
  if (status != null) {
    type = status.type;
  }
  let project = null;
  if ("ready" === type) {
    project = ConjureProjectStore.getProject(status.projectId);
  }
  const application = ApplicationStore.getApplication(applicationId);
  let install_scope;
  if (project != null) {
    install_scope = project.install_scope;
  }
  if ("guild" === install_scope) {
    if (null != project.guild_id) {
      if (null != application) {
        utils_FunctionUtils.ignoreErrors(
          (function openLiveOrSheet() {
            const self = this;
            const apply = closure_1_10.apply;
            if (typeof apply === "unknown") {
              let applyArgumentsResult = HermesBuiltin.applyArguments(self);
            } else {
              applyArgumentsResult = apply(self, arguments);
            }
            return applyArgumentsResult;
          })(project, application, guildId, ticket, channelId),
        );
      }
    }
  }
  ActionSheetActionCreatorsDefault.openLazy(asyncRequireImpl(12835, dependencyMap.paths), ConjureAppProfileSheet, {
    applicationId,
    guildId,
    channelId,
    ticket,
  });
  const obj3 = { applicationId, guildId, channelId, ticket };
}
export const CONJURE_APP_PROFILE_SHEET_KEY = "ConjureAppProfileSheet";
