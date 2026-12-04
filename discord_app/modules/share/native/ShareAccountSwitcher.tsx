// discord_app/modules/share/native/ShareAccountSwitcher.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../intl/index.native.tsx";
import ActionSheetActionCreatorsDefault from "../../action_sheet/native/ActionSheetActionCreators.tsx";
import MultiAccountActionCreators from "../../multi_account/MultiAccountActionCreators.tsx";
import ShareUtils from "ShareUtils.tsx";
import noop from "../../../../_runtime/metro/00019__.js";
import AuthenticationStore from "../../../stores/AuthenticationStore.tsx";

require = fn;
const View = fn(17).View;
const MultiAccountTokenStatus = fn(13209).MultiAccountTokenStatus;
let closure_7 = fn(15087).SHARE_ACCOUNT_SWITCHER_KEY;
let closure_8 = fn(13210).MultiAccountSwitchLocation;
const jsx = fn(21).jsx;
const createStyles = fn(5218);
let obj2 = { list: { paddingBottom: nativeDefault.space.PX_8 } };
let closure_10 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/share/native/ShareAccountSwitcher.tsx");

export default function ShareAccountSwitcher() {
  const tmp = closure_10();
  const multiAccountUsers = stateFromStores(15139).useMultiAccountUsers().multiAccountUsers;
  let obj = stateFromStores(15139);
  items = [AuthenticationStore];
  stateFromStores = stateFromStores(504).useStateFromStores(items, () => id.getId());
  const items1 = [stateFromStores];
  closure_1 = noop.useCallback((id) => {
    if (id.id !== stateFromStores) {
      if (id.tokenStatus === MultiAccountTokenStatus.INVALID) {
        ActionSheetActionCreatorsDefault.hideActionSheet(closure_7);
        const intl = util.intl;
        ShareUtils.showInformationToast(intl.string(util.t.pqvKWA));
      } else {
        ActionSheetActionCreatorsDefault.hideActionSheet(closure_7);
        MultiAccountActionCreators.switchAccount(id.id, false, constants.SHARE_EXTENSION);
      }
    }
  }, items1);
  let obj3 = { startExpanded: true, header: null, children: null };
  let obj4 = { title: null };
  let intl = stateFromStores(1113).intl;
  obj4.title = intl.string(stateFromStores(1113).t.WbFpq4);
  obj3.header = jsx(stateFromStores(7621).BottomSheetTitleHeader, { title: null });
  let obj2 = stateFromStores(504);
  obj3.children = (
    <View style={tmp.list}>
      {multiAccountUsers.map((user) => {
        closure_0 = user;
        const obj = { user, onPressUser: null, showActiveAccountLabel: true };
        let fn = null;
        if (user.id !== closure_0) {
          fn = () => closure_1(closure_0);
        }
        obj.onPressUser = fn;
        return jsx(closure_1(dependencyMap[17]), { user, onPressUser: null, showActiveAccountLabel: true }, user.id);
      })}
    </View>
  );
  return jsx(stateFromStores(7677).ActionSheet, { startExpanded: true, header: null, children: null });
}
