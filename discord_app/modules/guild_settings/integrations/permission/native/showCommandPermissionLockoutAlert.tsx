// === Module 21062: showCommandPermissionLockoutAlert ===

// Module 21062 (showCommandPermissionLockoutAlert)
import Constants from "Constants" /* 1071 */;
import util from "util" /* 1114 */;
import HelpdeskUtilsDefault from "HelpdeskUtils" /* 2198 */;
import actions_AlertActionCreatorsDefault from "actions/AlertActionCreators" /* 5833 */;
import LinkingDefault from "Linking" /* 6113 */;
import CommandPermissionLockout from "CommandPermissionLockout" /* 21061 */;
import size from "module_2" /* 2 */;

const HelpdeskArticles = Constants.HelpdeskArticles;
const result = size.fileFinishedImporting("modules/guild_settings/integrations/permission/native/showCommandPermissionLockoutAlert.tsx");

export default function showCommandPermissionLockoutAlert(arg0, name) {
  const obj2 = { title: null, body: null, cancelText: null, onCancel: null };
  const intl = util.intl;
  obj2.title = intl.string(util.t.vElC9b);
  let obj = actions_AlertActionCreatorsDefault;
  obj2.body = CommandPermissionLockout.getCommandPermissionLockoutMessage(arg0, name);
  const intl2 = util.intl;
  obj2.cancelText = intl2.string(util.t.psXQHP);
  obj2.onCancel = function onCancel() {
    const obj = LinkingDefault;
    obj.openURL(HelpdeskUtilsDefault.getArticleURL(constants.APPLICATION_COMMAND_PERMISSIONS_LOCKOUT));
  };
  obj.show(obj2);
};