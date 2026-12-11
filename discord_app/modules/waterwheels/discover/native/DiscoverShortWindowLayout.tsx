// discord_app/modules/waterwheels/discover/native/DiscoverShortWindowLayout.tsx
import useWindowDimensionsDefault from "../../../screen/useWindowDimensions.native.tsx";
import size from "../../../../../_runtime/metro/00002__.js";

const result = size.fileFinishedImporting("modules/waterwheels/discover/native/DiscoverShortWindowLayout.tsx");

export const GAME_GRADIENT_STOPS = [0.17857, 0.65714, 0.97143];
export const SERVER_IMAGE_HEIGHT = 148;
export const DISCOVER_ART_HEIGHT = 140;
export const DISCOVER_SHORT_WINDOW_ART_HEIGHT = 120;
export const DISCOVER_SHORT_WINDOW_ART_DELTA = 20;
export function isDiscoverShortWindow(height) {
  height = height.height;
  return height < 600 && height.width > height;
}
export function useDiscoverShortWindow() {
  const size = useWindowDimensionsDefault({ ignoreKeyboard: true });
  const height = size.height;
  return height < 600 && size.width > height;
}
export function anchorGradientStopsToBottom(
  GAME_GRADIENT_STOPS,
  DISCOVER_ART_HEIGHT,
  DISCOVER_SHORT_WINDOW_ART_HEIGHT,
) {
  closure_0 = DISCOVER_ART_HEIGHT;
  closure_1 = DISCOVER_SHORT_WINDOW_ART_HEIGHT;
  return GAME_GRADIENT_STOPS.map((item) => Math.max(0, Math.min(1, 1 - ((1 - item) * closure_0) / closure_1)));
}
