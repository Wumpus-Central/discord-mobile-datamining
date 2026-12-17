// discord_app/modules/voice_panel/native/hooks/useControlsHoverGesture.tsx
import _mod1714 from "../../../../../_runtime/metro/01714__.js";
import LegacyBaseButton from "../../../../../_runtime/07109_LegacyBaseButton.js";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
const VoicePanelModes = fn(11779).VoicePanelModes;
const VoicePanelControlsModes = fn(11777).VoicePanelControlsModes;
let closure_6 = {
  code: "(function useControlsHoverGestureTsx1(){let[connected,mode,workletVoicePanelModesPanel,controlsSpecs,workletVoicePanelControlsModesHidden,scheduleOnRN,showControls,lastIdleRefreshMillis,IDLE_REFRESH_DEBOUNCE_MILLIS,refreshIdleTimeout]=this.__closure;if(!connected.get())return;if(mode.get()!==workletVoicePanelModesPanel)return;const controlsHidden=controlsSpecs.get().mode===workletVoicePanelControlsModesHidden;if(controlsHidden){scheduleOnRN(showControls);return;}const currentTimeMillis=Date.now();if(currentTimeMillis-lastIdleRefreshMillis.get()<IDLE_REFRESH_DEBOUNCE_MILLIS)return;lastIdleRefreshMillis.set(currentTimeMillis);refreshIdleTimeout();})",
};
const size = fn(2);
let result = size.fileFinishedImporting("modules/voice_panel/native/hooks/useControlsHoverGesture.tsx");

export default function useControlsHoverGesture() {
  const context = refreshIdleTimeout.useContext(controlsSpecs(mode[3]));
  const connected = context.connected;
  controlsSpecs = context.controlsSpecs;
  mode = context.mode;
  refreshIdleTimeout = context.refreshIdleTimeout;
  const showControls = context.showControls;
  const sharedValue = connected(mode[4]).useSharedValue(0);
  items = [connected, mode, controlsSpecs, sharedValue, refreshIdleTimeout, showControls];
  return refreshIdleTimeout.useMemo(() => {
    const Gesture = LegacyBaseButton.Gesture;
    items = [
      closure_6,
      connected,
      mode,
      VoicePanelModes.PANEL,
      controlsSpecs,
      VoicePanelControlsModes.HIDDEN,
      _mod1714.scheduleOnRN,
      showControls,
      sharedValue,
      500,
      refreshIdleTimeout,
    ];
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    c3 = undefined;
    c4 = undefined;
    c5 = undefined;
    c6 = undefined;
    c7 = undefined;
    c8 = undefined;
    c9 = undefined;
    [tmp, tmp2, tmp3, tmp4, tmp5, tmp6, tmp7, tmp8, tmp9, tmp10, tmp11] = items;
    function useControlsHoverGestureTsx1() {
      if (_undefined.get()) {
        if (_undefined2.get() === c2) {
          if (_undefined3.get().mode === c4) {
            _undefined4(c6);
          } else {
            const _Date = Date;
            const timestamp = Date.now();
            if (timestamp - _undefined5.get() >= c8) {
              const result = _undefined5.set(timestamp);
              _undefined6();
            }
          }
        }
      }
    }
    const items1 = [tmp2, tmp3, tmp4, tmp5, tmp6, tmp7, tmp8, tmp9, tmp10, tmp11];
    useControlsHoverGestureTsx1.__closure = items1;
    useControlsHoverGestureTsx1.__workletHash = 4773795692256;
    useControlsHoverGestureTsx1.__initData = tmp;
    return Gesture.Hover().onUpdate(useControlsHoverGestureTsx1);
  }, items);
}
