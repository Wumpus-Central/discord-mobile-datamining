// discord_app/design/components/Sheet/native/ActionSheetPresenter.native.tsx
import ActionSheetActionCreatorsDefault from "../../../../modules/action_sheet/native/ActionSheetActionCreators.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import ActionSheetStore from "../../../../modules/action_sheet/native/ActionSheetStore.tsx";

const require = fn;
const StyleSheet = fn(17).StyleSheet;
const NOOP = fn(1071).NOOP;
let jsx = fn(21).jsx;
function TrackedWrapperInner(sheetKey) {
  sheetKey = sheetKey.sheetKey;
  transitionState = undefined;
  dependencyMap = undefined;
  noop = undefined;
  ({ content, impressionName, impressionProperties, zIndex, ref } = sheetKey);
  [transitionState, dependencyMap] = noop.useState("visible");
  _slicedToArray = noop.useRef(new Set());
  noop = noop.useRef(false);
  closure_5 = noop.useRef(false);
  const callback = noop.useCallback(() => {
    closure_4.current = true;
    for (const item10008 of tmp) {
      let item10008Result = item10008();
      continue;
    }
    const current = ref.current;
    current.clear();
  }, []);
  const callback1 = noop.useCallback(() => {
    if (ref2.current) {
      let resolveResult = _Promise.resolve();
    } else {
      resolveResult = new _Promise((arg0) => {
        const current = ref.current;
        return current.add(arg0);
      });
    }
    return resolveResult;
  }, []);
  items = [callback];
  const effect = noop.useEffect(() => {
    closure_4.current = false;
    return callback;
  }, items);
  jsx = noop.useRef(callback1);
  const callback2 = noop.useCallback((current) => {
    closure_8.current = current;
  }, []);
  noop.useRef(callback1);
  const callback3 = noop.useCallback(() => {
    ref4.current();
  }, []);
  const obj = { type: null, name: null, properties: null };
  set = new Set();
  obj.type = sheetKey(1267).ImpressionTypes.HALFSHEET;
  obj.name = impressionName;
  obj.properties = impressionProperties;
  transitionState(5834)(obj);
  const items1 = [callback];
  const imperativeHandle = noop.useImperativeHandle(
    ref,
    () => ({
      componentDidEnter() {
        if (ref.current) {
          callback();
        }
        ref.current = false;
        ref2.current = false;
        closure_1_2("visible");
      },
      componentWillLeave(current) {
        ref.current = true;
        closure_1_2("exiting");
        ref4.current = current;
      },
      componentDidLeave() {
        callback();
        closure_1_2("exited");
        ref4.current = callback1;
      },
    }),
    items1,
  );
  const items2 = [sheetKey];
  const callback4 = noop.useCallback(() => {
    ActionSheetActionCreatorsDefault.hideActionSheet(sheetKey);
  }, items2);
  const items3 = [transitionState, callback4, callback1, callback3, callback2];
  const items4 = [callback4];
  const memo = noop.useMemo(
    () => ({
      transitionState,
      close: callback4,
      waitForClose: callback1,
      onLeave: callback3,
      registerDismissHandler: callback2,
    }),
    items3,
  );
  const callback5 = noop.useCallback(() => {
    const current = ref3.current;
    if (current != null) {
      current();
    }
    callback4();
    return true;
  }, items4);
  transitionState(5821)(callback5);
  const tmp9 = transitionState(5834);
  return jsx(transitionState(7723).Provider, {
    value: memo,
    children: jsx(sheetKey(5806).Dialog, { dialogKey: sheetKey, onDismiss: callback4, zIndex, children: content }),
  });
}
const size = fn(2);
let result = size.fileFinishedImporting("design/components/Sheet/native/ActionSheetPresenter.native.tsx");

export function ActionSheetPresenter(appEntryKey) {
  appEntryKey = appEntryKey.appEntryKey;
  items = [appEntryKey];
  const effect = noop.useEffect(
    () => () => {
      const result = ActionSheetActionCreatorsDefault.resetActionSheetsForAppEntryKey(appEntryKey);
    },
    items,
  );
  const items1 = [ActionSheetStore];
  const stateFromStoresArray = appEntryKey(504).useStateFromStoresArray(items1, () => stack.getStack(), []);
  const found = stateFromStoresArray.filter((appEntryKey) => appEntryKey.appEntryKey === appEntryKey);
  const mapped = found.map((content) => (
    <TrackedWrapperInner
      key={content.key}
      sheetKey={content.key}
      content={content.content}
      impressionName={content.impressionName}
      impressionProperties={content.impressionProperties}
      zIndex={content.zIndex}
    />
  ));
  const obj = appEntryKey(504);
  return jsx(appEntryKey(13727).TransitionGroup, {
    style: StyleSheet.absoluteFill,
    component: appEntryKey(5754).TransitionGroupOverlayView,
    children: mapped,
  });
}
