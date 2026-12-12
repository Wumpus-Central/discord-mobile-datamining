// discord_app/modules/conjure/preview/useConjureProfileWidgetAction.tsx
import utils_FunctionUtils from "../../../../discord_common/js/shared/utils/FunctionUtils.tsx";
import UserActionCreators from "../../../actions/UserActionCreators.tsx";
import noop from "../../../../_runtime/metro/00019__.js";
import UserProfileStore from "../../user_profile/UserProfileStore.tsx";
import AuthenticationStore from "../../../stores/AuthenticationStore.tsx";
import ConjureLastIntegrationStatusStore from "../projects/ConjureLastIntegrationStatusStore.tsx";
import ConjureProjectStore from "../projects/ConjureProjectStore.tsx";

const require = globalThis.__r;

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/preview/useConjureProfileWidgetAction.tsx");

export default function useConjureProfileWidgetAction(install_scope, arg1) {
  _require = install_scope;
  let tmp2 = stateFromStores(13905)(install_scope);
  items = [AuthenticationStore];
  stateFromStores = require("initialize").useStateFromStores(items, () => id.getId());
  let tmp5 = arg1;
  if (arg1) {
    tmp5 = "guild" === install_scope.install_scope || install_scope.owner_user_id === stateFromStores;
    let tmp6 = "guild" === install_scope.install_scope || install_scope.owner_user_id === stateFromStores;
  }
  let tmp7 = tmp2;
  if (tmp2) {
    const supported_surfaces = install_scope.supported_surfaces;
    let hasItem;
    if (supported_surfaces != null) {
      hasItem = supported_surfaces.includes(tmp3(5424).ConjureSupportedSurface.PROFILE_WIDGET);
    }
    tmp7 = true === hasItem;
  }
  let obj = require("initialize");
  const items1 = [ConjureProjectStore, ConjureLastIntegrationStatusStore];
  const items2 = [,];
  ({ id: arr3[0], install_scope: arr3[1] } = install_scope);
  let tmp11 = tmp5;
  const stateFromStores1 = require("initialize").useStateFromStores(
    items1,
    () => {
      let tmp2 = "user" === install_scope.install_scope;
      if (tmp2) {
        let integrationStatus = ConjureProjectStore.getIntegrationStatus(install_scope.id);
        if (integrationStatus == null) {
          integrationStatus = ConjureLastIntegrationStatusStore.getIntegrationStatus(install_scope.id);
        }
        let prop;
        if (integrationStatus != null) {
          prop = integrationStatus.owner_authorization_revoked;
        }
        tmp2 = true === prop;
      }
      return tmp2;
    },
    items2,
  );
  if (tmp5) {
    tmp11 = tmp7;
  }
  if (tmp11) {
    tmp11 = !stateFromStores1;
  }
  dependencyMap = tmp11;
  const items3 = [tmp11, stateFromStores];
  const effect = noop.useEffect(() => {
    if (closure_2) {
      const obj = utils_FunctionUtils;
      obj.ignoreErrors(UserActionCreators.fetchProfile(stateFromStores));
    }
  }, items3);
  const tmp3Result = require("initialize");
  const items4 = [UserProfileStore];
  const items5 = [tmp11, stateFromStores, install_scope.application_id];
  const stateFromStores2 = require("initialize").useStateFromStores(
    items4,
    () => {
      if (closure_2) {
        const userProfile = UserProfileStore.getUserProfile(stateFromStores);
        let tmp5 = null;
        if (null != userProfile) {
          let tmp6 = null == userProfile.fetchError;
          if (tmp6) {
            let widgets = userProfile.widgets;
            if (widgets == null) {
              widgets = [];
            }
            tmp6 = !widgets.some((item) =>
              closure_0(closure_2[10]).isApplicationWidgetWithId(item, install_scope.application_id),
            );
          }
          tmp5 = tmp6;
        }
        return tmp5;
      } else {
        return false;
      }
    },
    items5,
  );
  let tmp14 = null;
  if (arg1) {
    if (!tmp5) {
      let tmp15 = null;
      if (tmp2) {
        tmp15 = null;
        if (null != stateFromStores2) {
          let str3 = "open";
          if (stateFromStores2) {
            str3 = "add";
          }
          tmp15 = str3;
        }
      }
      let str2 = tmp15;
    } else {
      str2 = "publish_first";
    }
    tmp14 = str2;
  }
  return tmp14;
}
