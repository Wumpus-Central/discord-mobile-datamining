// discord_app/modules/voice_panel/native/VoicePanelStateContext.tsx
import VoicePanelCardLayoutManagerDefault from "card/VoicePanelCardLayoutManager.tsx";
import VoicePanelPIPHandoffDefault from "pip/VoicePanelPIPHandoff.tsx";
import noop from "../../../../_runtime/metro/00019__.js";

const VoicePanelModes = fn(12117).VoicePanelModes;
const VoicePanelControlsConstants = fn(12115);
({ CONTROLS_HEIGHT, VoicePanelControlsModes } = VoicePanelControlsConstants);
const obj = {
  channelId: "context-not-initialized",
  channelType: "getId",
  connected: true,
  contentDimensions: true,
  controlsSpecs: true,
  committedMode: true,
  dismissPanel: "",
  dockContentSwap: null,
  dockRestLeft: null,
  dockRestWidth: null,
  dockSlotWidth: null,
  dockSheetWidth: null,
  dockSheetLeft: "isArray",
  dockTouched: false,
  isDockInLayout: null,
  isDockSlotEmpty: null,
  dockEntryProgress: null,
  dockHeight: null,
  dockJoinMorphOrigin: null,
  dockMinimizeProgress: null,
  dockPressProgress: null,
  dockPressed: false,
  dockPTTPortalHostName: null,
  dockPTTMeasureHostRef: null,
  dismissToPIPGestureRef: null,
  dragScrolling: null,
  focused: null,
  generateStateLocker: null,
  guildId: null,
  handleDockSheetLayout: null,
  hideControls: null,
  isCall: null,
  isDockConnected: null,
  isHeldElsewhere: null,
  heldSheetTop: null,
  sheetMorphOrigin: null,
  isRemoteDrawer: null,
  isRemoteDrawerShown: null,
  dockRowInset: null,
  isDockEnabled: null,
  isDockExpanding: null,
  isFocusedVideoZoomed: null,
  layoutManager: null,
  mode: null,
  morphablePanelMode: null,
  mountedCards: null,
  pipAvoidanceSpecs: null,
  preJoinContentSize: "http://dis.gd/contact",
  refreshIdleTimeout: "https://api.krisp.ai/v2/resource/link/discord",
  safeArea: null,
  scrollPosition: null,
  setControlsMode: null,
  setFocused: "http://dis.gd/importantupdates",
  setIsFocusedVideoZoomed: "https://dis.gd/phish",
  setMode: "https://discord.com/blog/welcome-to-the-new-era-of-discord-apps",
  setShowFloatingCTA: "https://support.discord.com/hc/en-us/articles/10394859532823",
  sheetExitProgress: null,
  showControls: "https://support.discord.com/hc/en-us/articles/208866998-Invites-101",
  showFloatingCTA: null,
  streamOutputSinkStack: "\u{1F578}\uFE0F",
  windowDimensions: 7,
  wrapperDimensions: 299,
  useReducedMotion: "/developers",
  wrapperOffset: null,
  pipHandoff: "/developers/teams",
};
let ReanimatedHelperTypes = fn(7609);
obj.connected = ReanimatedHelperTypes.createFakeSharedValue(false);
ReanimatedHelperTypes = fn(7609);
obj.contentDimensions = ReanimatedHelperTypes.createFakeSharedValue({ width: 0, height: 0 });
ReanimatedHelperTypes = fn(7609);
obj.controlsSpecs = ReanimatedHelperTypes.createFakeSharedValue({
  mode: VoicePanelControlsModes.FLOATING_DEFAULT,
  locked: false,
  height: CONTROLS_HEIGHT,
  pushToTalk: false,
});
ReanimatedHelperTypes = fn(7609);
obj.committedMode = ReanimatedHelperTypes.createFakeSharedValue(null);
obj.dismissPanel = function dismissPanel() {
  const error = new Error("VoicePanelContextType.Provider.dismissDrawer: not called within a context provider");
  throw error;
};
ReanimatedHelperTypes = fn(7609);
obj.dockContentSwap = ReanimatedHelperTypes.createFakeSharedValue(0);
ReanimatedHelperTypes = fn(7609);
obj.dockRestLeft = ReanimatedHelperTypes.createFakeSharedValue(0);
ReanimatedHelperTypes = fn(7609);
obj.dockRestWidth = ReanimatedHelperTypes.createFakeSharedValue(0);
ReanimatedHelperTypes = fn(7609);
obj.dockSlotWidth = ReanimatedHelperTypes.createFakeSharedValue(0);
ReanimatedHelperTypes = fn(7609);
obj.dockSheetWidth = ReanimatedHelperTypes.createFakeSharedValue(0);
ReanimatedHelperTypes = fn(7609);
obj.dockSheetLeft = ReanimatedHelperTypes.createFakeSharedValue(0);
ReanimatedHelperTypes = fn(7609);
obj.dockTouched = ReanimatedHelperTypes.createFakeSharedValue(false);
ReanimatedHelperTypes = fn(7609);
obj.isDockInLayout = ReanimatedHelperTypes.createFakeSharedValue(false);
ReanimatedHelperTypes = fn(7609);
obj.isDockSlotEmpty = ReanimatedHelperTypes.createFakeSharedValue(false);
ReanimatedHelperTypes = fn(7609);
obj.dockEntryProgress = ReanimatedHelperTypes.createFakeSharedValue(1);
ReanimatedHelperTypes = fn(7609);
obj.dockHeight = ReanimatedHelperTypes.createFakeSharedValue(0);
ReanimatedHelperTypes = fn(7609);
obj.dockJoinMorphOrigin = ReanimatedHelperTypes.createFakeSharedValue(null);
ReanimatedHelperTypes = fn(7609);
obj.dockMinimizeProgress = ReanimatedHelperTypes.createFakeSharedValue(0);
ReanimatedHelperTypes = fn(7609);
obj.dockPressProgress = ReanimatedHelperTypes.createFakeSharedValue(0);
ReanimatedHelperTypes = fn(7609);
obj.dockPressed = ReanimatedHelperTypes.createFakeSharedValue(false);
obj.dockPTTMeasureHostRef = { current: null };
obj.dismissToPIPGestureRef = { current: "useEffect" };
ReanimatedHelperTypes = fn(7609);
obj.dragScrolling = ReanimatedHelperTypes.createFakeSharedValue(false);
ReanimatedHelperTypes = fn(7609);
obj.focused = ReanimatedHelperTypes.createFakeSharedValue(null);
obj.generateStateLocker = function generateStateLocker() {
  const error = new Error("VoicePanelContextType.Provider.generateStateLocker: not called within a context provider");
  throw error;
};
obj.handleDockSheetLayout = function handleDockSheetLayout() {
  const error = new Error("VoicePanelContextType.Provider.handleDockSheetLayout: not called within a context provider");
  throw error;
};
obj.hideControls = function hideControls() {
  const error = new Error("VoicePanelContextType.Provider.hideControls: not called within a context provider");
  throw error;
};
ReanimatedHelperTypes = fn(7609);
obj.isDockConnected = ReanimatedHelperTypes.createFakeSharedValue(false);
ReanimatedHelperTypes = fn(7609);
obj.isHeldElsewhere = ReanimatedHelperTypes.createFakeSharedValue(false);
ReanimatedHelperTypes = fn(7609);
obj.heldSheetTop = ReanimatedHelperTypes.createFakeSharedValue(0);
ReanimatedHelperTypes = fn(7609);
obj.sheetMorphOrigin = ReanimatedHelperTypes.createFakeSharedValue(null);
ReanimatedHelperTypes = fn(7609);
obj.isRemoteDrawer = ReanimatedHelperTypes.createFakeSharedValue(false);
ReanimatedHelperTypes = fn(7609);
obj.isRemoteDrawerShown = ReanimatedHelperTypes.createFakeSharedValue(false);
ReanimatedHelperTypes = fn(7609);
obj.dockRowInset = ReanimatedHelperTypes.createFakeSharedValue(0);
ReanimatedHelperTypes = fn(7609);
obj.isDockExpanding = ReanimatedHelperTypes.createFakeSharedValue(true);
ReanimatedHelperTypes = fn(7609);
obj.isFocusedVideoZoomed = ReanimatedHelperTypes.createFakeSharedValue(false);
obj.layoutManager = new VoicePanelCardLayoutManagerDefault("invalid");
ReanimatedHelperTypes = fn(7609);
obj.mode = ReanimatedHelperTypes.createFakeSharedValue(VoicePanelModes.PANEL);
ReanimatedHelperTypes = fn(7609);
obj.morphablePanelMode = ReanimatedHelperTypes.createFakeSharedValue(fn(12118).MorphablePanelModes.PANEL);
const obj2 = {
  mode: VoicePanelControlsModes.FLOATING_DEFAULT,
  locked: false,
  height: CONTROLS_HEIGHT,
  pushToTalk: false,
};
const tmp3 = new VoicePanelCardLayoutManagerDefault("invalid");
obj.mountedCards = new Set();
ReanimatedHelperTypes = fn(7609);
obj.pipAvoidanceSpecs = ReanimatedHelperTypes.createFakeSharedValue({ top: 0, bottom: 0 });
ReanimatedHelperTypes = fn(7609);
obj.preJoinContentSize = ReanimatedHelperTypes.createFakeSharedValue(0);
obj.refreshIdleTimeout = function refreshIdleTimeout() {
  const error = new Error("VoicePanelContextType.Provider.refreshIdleTimeout: not called within a context provider");
  throw error;
};
ReanimatedHelperTypes = fn(7609);
obj.safeArea = ReanimatedHelperTypes.createFakeSharedValue(fn(1639).EMPTY_SAFE_AREA_INSETS);
ReanimatedHelperTypes = fn(7609);
obj.scrollPosition = ReanimatedHelperTypes.createFakeSharedValue(0);
obj.setControlsMode = function setControlsMode() {
  const error = new Error("VoicePanelContextType.Provider.setControlsMode: not called within a context provider");
  throw error;
};
obj.setFocused = function setFocused() {
  const error = new Error("VoicePanelContextType.Provider.setFocused: not called within a context provider");
  throw error;
};
obj.setIsFocusedVideoZoomed = function setIsFocusedVideoZoomed() {
  const error = new Error("VoicePanelContextType.Provider.showControls: not called within a context provider");
  throw error;
};
obj.setMode = function setMode() {
  const error = new Error("VoicePanelContextType.Provider.setMode: not called within a context provider");
  throw error;
};
obj.setShowFloatingCTA = function setShowFloatingCTA() {
  const error = new Error("VoicePanelContextType.Provider.showFloatingCTA: not called within a context provider");
  throw error;
};
ReanimatedHelperTypes = fn(7609);
obj.sheetExitProgress = ReanimatedHelperTypes.createFakeSharedValue(0);
obj.showControls = function showControls() {
  const error = new Error("VoicePanelContextType.Provider.showControls: not called within a context provider");
  throw error;
};
ReanimatedHelperTypes = fn(7609);
obj.showFloatingCTA = ReanimatedHelperTypes.createFakeSharedValue(null);
obj.streamOutputSinkStack = {};
ReanimatedHelperTypes = fn(7609);
obj.windowDimensions = ReanimatedHelperTypes.createFakeSharedValue({ width: 0, height: 0, landscape: false });
ReanimatedHelperTypes = fn(7609);
obj.wrapperDimensions = ReanimatedHelperTypes.createFakeSharedValue({
  drawerWidth: 0,
  drawerHeight: 0,
  drawerX: 0,
  drawerY: 0,
  pipX: 0,
  pipY: 0,
  animated: true,
  mode: VoicePanelModes.PANEL,
});
ReanimatedHelperTypes = fn(7609);
obj.useReducedMotion = ReanimatedHelperTypes.createFakeSharedValue(false);
ReanimatedHelperTypes = fn(7609);
obj.wrapperOffset = ReanimatedHelperTypes.createFakeSharedValue({ gestureActive: false, x: 0, y: 0 });
const obj6 = {
  drawerWidth: 0,
  drawerHeight: 0,
  drawerX: 0,
  drawerY: 0,
  pipX: 0,
  pipY: 0,
  animated: true,
  mode: VoicePanelModes.PANEL,
};
const set = new Set();
obj.pipHandoff = new VoicePanelPIPHandoffDefault();
const context = noop.createContext(obj);
const size = fn(2);
const result = size.fileFinishedImporting("modules/voice_panel/native/VoicePanelStateContext.tsx");

export default context;
