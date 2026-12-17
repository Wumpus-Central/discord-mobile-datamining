// discord_common/js/packages/design/native.tsx
import ManaContext from "components/ManaContext/ManaContext.native.tsx";
import GraphicTypes from "components/Graphic/GraphicTypes.native.tsx";
import _mod5474 from "components/Graphic/GraphicTypes.shared.tsx";
import size from "../../../../_runtime/metro/00002__.js";
import AccessibilityConstants from "components/AccessibilityPreferencesContext/AccessibilityConstants.tsx";

const require = globalThis.__r;

const result = size.fileFinishedImporting("../discord_common/js/packages/design/native.tsx");
for (const key10018 in require("AccessibilityAnnouncer")) {
  arg5[key10018] = require("AccessibilityAnnouncer")[key10018];
  continue;
}
for (const key10022 in require("useA11yRolesNative")) {
  arg5[key10022] = require("useA11yRolesNative")[key10022];
  continue;
}
for (const key10026 in require("useFieldLabelA11yNative")) {
  arg5[key10026] = require("useFieldLabelA11yNative")[key10026];
  continue;
}
for (const key10030 in require("AccessibilityPreferencesContext")) {
  arg5[key10030] = require("AccessibilityPreferencesContext")[key10030];
  continue;
}
for (const key10035 in _module1) {
  arg5[key10035] = AccessibilityConstants[key10035];
  continue;
}
for (const key10039 in require("AccessibilityAnnouncerLiveRegion")) {
  arg5[key10039] = require("AccessibilityAnnouncerLiveRegion")[key10039];
  continue;
}
for (const key10043 in require("ThemeUtils")) {
  arg5[key10043] = require("ThemeUtils")[key10043];
  continue;
}
for (const key10047 in require("MotionTypes")) {
  arg5[key10047] = require("MotionTypes")[key10047];
  continue;
}
for (const key10051 in require("TransitionGroup/TransitionGroup")) {
  arg5[key10051] = require("TransitionGroup/TransitionGroup")[key10051];
  continue;
}
for (const key10055 in require("ThemeContext")) {
  arg5[key10055] = require("ThemeContext")[key10055];
  continue;
}
for (const key10059 in require("ThemeContextProvider")) {
  arg5[key10059] = require("ThemeContextProvider")[key10059];
  continue;
}
for (const key10063 in require("ThemeContextProvider/ThemeTypes")) {
  arg5[key10063] = require("ThemeContextProvider/ThemeTypes")[key10063];
  continue;
}
for (const key10067 in require("ThemeContextFlags")) {
  arg5[key10067] = require("ThemeContextFlags")[key10067];
  continue;
}
for (const key10071 in require("components/Rive/native/generated/index.tsx")) {
  arg5[key10071] = require("components/Rive/native/generated/index.tsx")[key10071];
  continue;
}
for (const key10075 in require("shared/Colors")) {
  arg5[key10075] = require("shared/Colors")[key10075];
  continue;
}

export const ManaContext = ManaContext.ManaContext;
export const ManaContextProvider = ManaContext.ManaContextProvider;
export const useManaContext = ManaContext.useManaContext;
export const getGraphicOwnAspectRatio = GraphicTypes.getGraphicOwnAspectRatio;
export const isAnimatedAsset = GraphicTypes.isAnimatedAsset;
export const isIllustration = GraphicTypes.isIllustration;
export const isImage = GraphicTypes.isImage;
export const DEFAULT_ILLOCON_GRAPHIC_SIZE = _mod5474.DEFAULT_ILLOCON_GRAPHIC_SIZE;
export const isIlloconComponent = _mod5474.isIlloconComponent;
