// discord_app/modules/soundboard/getSoundboardSectionKind.tsx
import SoundboardTypes from "SoundboardTypes.tsx";
import size from "../../../_runtime/metro/00002__.js";

const result = size.fileFinishedImporting("modules/soundboard/getSoundboardSectionKind.tsx");

export default function getSoundboardSectionKind(arg0) {
  if (SoundboardTypes.SoundboardSoundGridSectionType.FAVORITES === arg0) {
    return "favorites";
  } else if (SoundboardTypes.SoundboardSoundGridSectionType.FREQUENTLY_USED === arg0) {
    return "recent";
  } else if (SoundboardTypes.SoundboardSoundGridSectionType.GUILD === arg0) {
    return "guild";
  } else if (SoundboardTypes.SoundboardSoundGridSectionType.DEFAULTS === arg0) {
    return "soundboard_default";
  } else if (SoundboardTypes.SoundboardSoundGridSectionType.TOP_SOUNDS === arg0) {
    return "top_sounds";
  } else if (SoundboardTypes.SoundboardSoundGridSectionType.NITRO_PREMIUM === arg0) {
    return "nitro_premium";
  } else {
    return "search";
  }
}
