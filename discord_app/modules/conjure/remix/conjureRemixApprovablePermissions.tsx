// === Module 10753: conjureRemixApprovablePermissions ===

// Module 10753 (conjureRemixApprovablePermissions)
import ConjureProjectTypes from "ConjureProjectTypes" /* 5371 */;
import ApplicationIntegrationType from "ApplicationIntegrationType" /* 7832 */;
import ApplicationStore from "ApplicationStore" /* 2170 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5370 */;

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/remix/conjureRemixApprovablePermissions.tsx");

export default function conjureRemixApprovablePermissions(arg0) {
  const project = ConjureProjectStore.getProject(arg0);
  application_id = null;
  if (null != project) {
    application_id = null;
    if (!obj2.isFullConjureProjectRecord(project)) {
      application_id = null;
      if (null != project.guild_id) {
        application_id = project.application_id;
      }
    }
    obj2 = ConjureProjectTypes;
  }
  if (null == application_id) {
    const integrationStatus = ConjureProjectStore.getIntegrationStatus(arg0);
    let prop;
    if (integrationStatus != null) {
      prop = integrationStatus.approvable_bot_permissions;
    }
    if (prop == null) {
      prop = null;
    }
    return prop;
  } else {
    let application = null;
    if (ApplicationStore.isHydrated(application_id)) {
      application = ApplicationStore.getApplication(application_id);
    }
    if (null == application) {
      return null;
    } else {
      const integrationTypesConfig = application.integrationTypesConfig;
      let oauth2InstallParams;
      if (integrationTypesConfig != null) {
        const tmp8 = integrationTypesConfig[ApplicationIntegrationType.ApplicationIntegrationType.GUILD_INSTALL];
        if (tmp8 != null) {
          oauth2InstallParams = tmp8.oauth2InstallParams;
        }
      }
      if (oauth2InstallParams == null) {
        oauth2InstallParams = application.installParams;
      }
      let permissions;
      if (oauth2InstallParams != null) {
        permissions = oauth2InstallParams.permissions;
      }
      let str2 = "0";
      if (null != permissions) {
        str2 = "0";
        if (obj3.test(permissions)) {
          str2 = permissions;
        }
        obj3 = /^\d+$/;
      }
      return str2;
    }
  }
};
export function conjureRemixPublicApplicationId(arg0) {
  const project = ConjureProjectStore.getProject(arg0);
  application_id = null;
  if (null != project) {
    application_id = null;
    if (!obj.isFullConjureProjectRecord(project)) {
      application_id = null;
      if (null != project.guild_id) {
        application_id = project.application_id;
      }
    }
    obj = ConjureProjectTypes;
  }
  return application_id;
}