// === Module 15183: conjureProjectConnection ===

// Module 15183 (conjureProjectConnection)
import DispatcherDefault from "Dispatcher" /* 572 */;
import utils_FunctionUtils from "utils/FunctionUtils" /* 5361 */;
import ConjureActionCreators from "ConjureActionCreators" /* 7813 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5425 */;

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/projects/conjureProjectConnection.tsx");

export const projectStepHandlers = {
  project_named(name, projectId) {
    projectId = projectId.projectId;
    const project = ConjureProjectStore.getProject(projectId);
    if (tmp2) {
      const obj2 = { type: "CONJURE_PROJECT_UPDATE_SUCCESS", project: null };
      const obj3 = {};
      const merged = Object.assign(project);
      obj3.name = name.name;
      obj2.project = obj3;
      DispatcherDefault.dispatch(obj2);
    }
    const obj4 = utils_FunctionUtils;
    tmp2 = null != project && null != name.name;
    obj4.ignoreErrors(ConjureActionCreators.refreshPreviewApplication(projectId));
  },
  app_profile_updated(arg0, projectId) {
    projectId = projectId.projectId;
    const obj = utils_FunctionUtils;
    obj.ignoreErrors(ConjureActionCreators.refreshPreviewApplication(projectId));
    const obj3 = utils_FunctionUtils;
    const obj4 = ConjureActionCreators;
    obj3.ignoreErrors(obj4.getProject(projectId, undefined, ConjureActionCreators.currentSession()));
  }
};