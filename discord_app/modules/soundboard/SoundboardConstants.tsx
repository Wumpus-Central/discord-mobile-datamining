// === Module 6745: SoundboardConstants ===

// Module 6745 (SoundboardConstants)
import size from "module_2" /* 2 */;

const obj = { SUCCESS: 0, [0]: "SUCCESS", INTERRUPTED: 1, [1]: "INTERRUPTED" };
const items = [, ];
({ SUCCESS: arr[0], INTERRUPTED: arr[1] } = obj);
const result = size.fileFinishedImporting("modules/soundboard/SoundboardConstants.tsx");

export const MAX_LENGTH_SOUND_NAME = 32;
export const MAX_SOUND_FILE_SIZE_KILO_BYTES = 512;
export const MAX_SOUND_FILE_SIZE_BYTES = 524288;
export const MAX_SOUND_LENGTH_SECONDS = 5;
export const DEFAULT_SOUND_GUILD_ID = "0";
export const SoundboardPlaybackStatus = obj;
export const SoundboardPickerType = { FULL_PICKER: "full", QUICK_ACCESS: "quick access", WHEEL: "wheel" };
export const SUCCESSFUL_SOUNDBOARD_PLAYBACKS = new Set(items);
export const SoundboardWheelSize = { width: 424, height: 424, padding: 100 };
export const DEFAULT_KEYBIND = "ctrl+`";
export const EMPTY_SOUND_LIST = [];
export const EMPTY_SOUND_ID_LIST = [];
export const CUSTOM_CALL_SOUND_GLOBAL_GUILD_ID = "0";
export const EFFECT_BUTTON_HOVER_TIME_HIDE_MS = 300;
export const EFFECT_BUTTON_HOVER_TIME_SHOW_MS = 200;
export const NITRO_PREMIUM_SOUND_PACK = "nitro_sounds";
export const NITRO_PREMIUM_COLLECTION_ICON_SIZE = 14;
export const NITRO_PREMIUM_PICKER_LOCATION = "SoundboardSoundGrid";
export const NITRO_SOUNDS_TAKEOVER_LOCATION = "NitroSoundsQuickAccessTakeover";
export const NITRO_SOUNDS_TAKEOVER_SOUND_COUNT = 3;