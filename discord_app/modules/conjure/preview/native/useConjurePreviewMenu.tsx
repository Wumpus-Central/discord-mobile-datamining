// === Module 19640: useConjurePreviewMenu ===

// Module 19640 (useConjurePreviewMenu)
import util from "util" /* 1114 */;
import _modDef4499 from "module_4499" /* 4499 */;
import ToastUtils from "ToastUtils" /* 6116 */;
import conjureExternalConnections from "conjureExternalConnections" /* 19642 */;
import conjureProjectMenuItems from "conjureProjectMenuItems" /* 19644 */;
import noop from "module_19" /* 19 */;
import ConjureSettingsStore from "ConjureSettingsStore" /* 8066 */;

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/preview/native/useConjurePreviewMenu.tsx");

export default function useConjurePreviewMenu(projectId) {
  projectId = projectId.projectId;
  let connect;
  let memo;
  const conjureConnectActions = projectId(connect[2]).useConjureConnectActions(projectId, projectId(connect[3]).presentError);
  const pending = conjureConnectActions.pending;
  connect = conjureConnectActions.connect;
  let obj = projectId(connect[2]);
  items = [memo];
  const items1 = [projectId];
  const stateFromStores = projectId(connect[4]).useStateFromStores(items, () => ConjureSettingsStore.getDeclaredConnections(projectId), items1);
  const items2 = [stateFromStores];
  memo = stateFromStores.useMemo(() => conjureExternalConnections.externalConnectionOffers(stateFromStores), items2);
  const items3 = [pending, memo];
  const memo1 = stateFromStores.useMemo(() => conjureProjectMenuItems.previewMenuItems({ canRefresh: false, refreshPending: false, offers: memo, connectPending: pending }), items3);
  const items4 = [connect, stateFromStores];
  const onPress = stateFromStores.useCallback((arg0) => {
    const connectionType = arg0;
    const found = stateFromStores.find((type) => type.type === connectionType.connectionType);
    if (null != found) {
      if (found.configured) {
        connect(found);
      } else {
        const intl = util.intl;
        ToastUtils.presentError(intl.string(_modDef4499["jCQ/1B"]));
      }
    }
  }, items4);
  const items5 = [memo1, onPress];
  return stateFromStores.useMemo(() => ({ items: memo1, onPress }), items5);
};