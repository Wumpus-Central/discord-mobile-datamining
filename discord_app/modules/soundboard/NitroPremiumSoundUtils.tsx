// discord_app/modules/soundboard/NitroPremiumSoundUtils.tsx
import util from "../../intl/index.native.tsx";
import _modDef3044 from "../premium/nitro_sounds/NitroSounds.messages.js";
import SoundboardConstants from "SoundboardConstants.tsx";
import size from "../../../_runtime/metro/00002__.js";

const NITRO_PREMIUM_SOUND_PACK = SoundboardConstants.NITRO_PREMIUM_SOUND_PACK;
const obj = {
  BONK: "1574540482418049106",
  MEOW: "1574540482418049107",
  HYPE: "1574540482418049108",
  DUN_DUN_DUN: "1574540482418049109",
  KNOCK: "1574540482418049110",
  DING_DONG: "1574540482418049111",
  OOF: "1574540482418049112",
  FLUSH: "1574540482418049113",
  WHAT_THE_BLEEP: "1574540482418049114",
  HEHEHE: "1574540482418049115",
  WOW: "1574540482439024690",
  LEVEL_UP: "1574540482439024691",
};
const items = [obj.BONK, _modDef3044.ZcGBYv];
const items1 = [items, , , , , , , , , , ,];
const items2 = [obj.MEOW, _modDef3044.ANfV46];
items1[1] = items2;
const items3 = [obj.HYPE, _modDef3044.zo9GWH];
items1[2] = items3;
const items4 = [obj.DUN_DUN_DUN, _modDef3044.hVFFDL];
items1[3] = items4;
const items5 = [obj.KNOCK, _modDef3044.w45wat];
items1[4] = items5;
const items6 = [obj.DING_DONG, _modDef3044.CTvFso];
items1[5] = items6;
const items7 = [obj.OOF, _modDef3044.rbbMa5];
items1[6] = items7;
const items8 = [obj.FLUSH, _modDef3044.fj9udC];
items1[7] = items8;
const items9 = [obj.WHAT_THE_BLEEP, _modDef3044.McCIhN];
items1[8] = items9;
const items10 = [obj.HEHEHE, _modDef3044.ZdFqTs];
items1[9] = items10;
const items11 = [obj.WOW, _modDef3044.e26TM3];
items1[10] = items11;
const items12 = [obj.LEVEL_UP, _modDef3044["08v3re"]];
items1[11] = items12;
const map = new Map(items1);
const result = size.fileFinishedImporting("modules/soundboard/NitroPremiumSoundUtils.tsx");

export const NitroPremiumSoundIds = obj;
export function isNitroPremiumSoundPack(sound_pack) {
  return sound_pack === NITRO_PREMIUM_SOUND_PACK;
}
export function isNitroPremiumSound(soundPack) {
  return soundPack.soundPack === NITRO_PREMIUM_SOUND_PACK;
}
export function getSoundboardSoundName(soundPack) {
  if (soundPack.soundPack === NITRO_PREMIUM_SOUND_PACK) {
    value = map.get(soundPack.soundId);
    if (null != value) {
      const intl = util.intl;
      let name = intl.string(value);
    } else {
      name = soundPack.name;
    }
    return name;
  } else {
    return soundPack.name;
  }
}
