// discord_app/modules/conjure/server_workspace/conjureServerProject.tsx
import ConjureActivity from "../projects/ConjureActivity.tsx";
import conjurePageRoutes from "../pages/conjurePageRoutes.tsx";
import ConjureProjectStore from "../projects/ConjureProjectStore.tsx";

require = fn;
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/server_workspace/conjureServerProject.tsx");

export function conjureServerProjectGuildId(project) {
  let install_scope;
  if (project != null) {
    install_scope = project.install_scope;
  }
  let result = null;
  if ("guild" === install_scope) {
    result = ConjureActivity.conjureProjectGuildId(project);
  }
  return result;
}
export function getConjureServerProjects(item) {
  closure_0 = item;
  items = [...ConjureProjectStore.getOwnedProjects(), ...ConjureProjectStore.getSharedProjects(item)];
  return items.filter((install_scope) => {
    install_scope = undefined;
    if (install_scope != null) {
      install_scope = install_scope.install_scope;
    }
    let result = null;
    if ("guild" === install_scope) {
      result = ConjureActivity.conjureProjectGuildId(install_scope);
    }
    return result === closure_0;
  });
}
export function conjureProjectRoute(projectId) {
  const project = ConjureProjectStore.getProject(projectId);
  let install_scope;
  if (project != null) {
    install_scope = project.install_scope;
  }
  let result = null;
  if ("guild" === install_scope) {
    result = ConjureActivity.conjureProjectGuildId(project);
  }
  if (null != result) {
    let result1 = conjurePageRoutes.conjureServerProjectRoute(result, projectId);
  } else {
    result1 = conjurePageRoutes.conjurePageRoute(projectId);
  }
  return result1;
}
