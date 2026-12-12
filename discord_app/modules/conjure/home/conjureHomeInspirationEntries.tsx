// discord_app/modules/conjure/home/conjureHomeInspirationEntries.tsx
import util from "../../../intl/index.native.tsx";
import _modDef4381 from "../intl/ConjureUntranslated.messages.js";
import size from "../../../../_runtime/metro/00002__.js";

const result = size.fileFinishedImporting("modules/conjure/home/conjureHomeInspirationEntries.tsx");

export function conjureHomeCategoryLabel(category) {
  if ("games" === category) {
    const intl6 = util.intl;
    return intl6.string(_modDef4381["JU01/4"]);
  } else if ("apps" === category) {
    const intl5 = util.intl;
    return intl5.string(_modDef4381["bvcT/Q"]);
  } else if ("profile_widget" === category) {
    const intl4 = util.intl;
    return intl4.string(_modDef4381.GUb2zA);
  } else if ("overlay_widget" === category) {
    const intl3 = util.intl;
    return intl3.string(_modDef4381.uVOH1p);
  } else if ("automod" === category) {
    const intl2 = util.intl;
    return intl2.string(_modDef4381["+EKk4D"]);
  } else if ("chat_bot" === category) {
    const intl = util.intl;
    return intl.string(_modDef4381.KBHZfO);
  }
}
export const CONJURE_FEATURED_PROJECT_COUNT = 6;
export function conjureHomeInspirationEntries() {
  const obj = {
    id: "server-calendar",
    category: "apps",
    shortPrompt: null,
    fullPrompt: null,
    name: null,
    authorAvatarSeed: "1",
  };
  const intl = util.intl;
  obj.shortPrompt = intl.string(_modDef4381.qbaf5O);
  const intl2 = util.intl;
  obj.fullPrompt = intl2.string(_modDef4381.vo1ZBs);
  const intl3 = util.intl;
  obj.name = intl3.string(_modDef4381.Zx7B6B);
  items = [obj, , , , , , , , , ,];
  const obj2 = {
    id: "cowboy-chat-bot",
    category: "chat_bot",
    shortPrompt: null,
    fullPrompt: null,
    name: null,
    authorAvatarSeed: "2",
  };
  const intl4 = util.intl;
  obj2.shortPrompt = intl4.string(_modDef4381.i0y7Ld);
  const intl5 = util.intl;
  obj2.fullPrompt = intl5.string(_modDef4381.Hddwvt);
  const intl6 = util.intl;
  obj2.name = intl6.string(_modDef4381.dLyihE);
  items[1] = obj2;
  const obj3 = {
    id: "library-voice-channel",
    category: "games",
    shortPrompt: null,
    fullPrompt: null,
    name: null,
    authorAvatarSeed: "3",
  };
  const intl7 = util.intl;
  obj3.shortPrompt = intl7.string(_modDef4381.vYjIS6);
  const intl8 = util.intl;
  obj3.fullPrompt = intl8.string(_modDef4381["4pASEG"]);
  const intl9 = util.intl;
  obj3.name = intl9.string(_modDef4381.e8Jbz3);
  items[2] = obj3;
  const obj4 = {
    id: "flappy-discord",
    category: "games",
    shortPrompt: null,
    fullPrompt: null,
    name: null,
    authorAvatarSeed: "4",
  };
  const intl10 = util.intl;
  obj4.shortPrompt = intl10.string(_modDef4381.gtX7tS);
  const intl11 = util.intl;
  obj4.fullPrompt = intl11.string(_modDef4381["Sfa50+"]);
  const intl12 = util.intl;
  obj4.name = intl12.string(_modDef4381.Tbag5k);
  items[3] = obj4;
  const obj5 = {
    id: "no-yelling",
    category: "automod",
    shortPrompt: null,
    fullPrompt: null,
    name: null,
    authorAvatarSeed: "5",
  };
  const intl13 = util.intl;
  obj5.shortPrompt = intl13.string(_modDef4381.H8fuGK);
  const intl14 = util.intl;
  obj5.fullPrompt = intl14.string(_modDef4381.XuiHpi);
  const intl15 = util.intl;
  obj5.name = intl15.string(_modDef4381["5XJ55E"]);
  items[4] = obj5;
  const obj6 = {
    id: "what-should-we-play",
    category: "apps",
    shortPrompt: null,
    fullPrompt: null,
    name: null,
    authorAvatarSeed: "6",
  };
  const intl16 = util.intl;
  obj6.shortPrompt = intl16.string(_modDef4381.tZv5cM);
  const intl17 = util.intl;
  obj6.fullPrompt = intl17.string(_modDef4381.qd87yI);
  const intl18 = util.intl;
  obj6.name = intl18.string(_modDef4381["7KvZ91"]);
  items[5] = obj6;
  const obj7 = {
    id: "squad-finder",
    category: "apps",
    shortPrompt: null,
    fullPrompt: null,
    name: null,
    authorAvatarSeed: "1",
  };
  const intl19 = util.intl;
  obj7.shortPrompt = intl19.string(_modDef4381["Y/453A"]);
  const intl20 = util.intl;
  obj7.fullPrompt = intl20.string(_modDef4381.nHQ0Ve);
  const intl21 = util.intl;
  obj7.name = intl21.string(_modDef4381["L+nlQC"]);
  items[6] = obj7;
  const obj8 = {
    id: "quote-bot",
    category: "chat_bot",
    shortPrompt: null,
    fullPrompt: null,
    name: null,
    authorAvatarSeed: "2",
  };
  const intl22 = util.intl;
  obj8.shortPrompt = intl22.string(_modDef4381["7Bmvti"]);
  const intl23 = util.intl;
  obj8.fullPrompt = intl23.string(_modDef4381.gVkSzs);
  const intl24 = util.intl;
  obj8.name = intl24.string(_modDef4381["62+EII"]);
  items[7] = obj8;
  const obj9 = {
    id: "link-guard",
    category: "automod",
    shortPrompt: null,
    fullPrompt: null,
    name: null,
    authorAvatarSeed: "3",
  };
  const intl25 = util.intl;
  obj9.shortPrompt = intl25.string(_modDef4381.Nj8nah);
  const intl26 = util.intl;
  obj9.fullPrompt = intl26.string(_modDef4381.vMA5Ft);
  const intl27 = util.intl;
  obj9.name = intl27.string(_modDef4381["M+358g"]);
  items[8] = obj9;
  const obj10 = {
    id: "game-shelf",
    category: "profile_widget",
    shortPrompt: null,
    fullPrompt: null,
    name: null,
    authorAvatarSeed: "4",
  };
  const intl28 = util.intl;
  obj10.shortPrompt = intl28.string(_modDef4381.a7XuBF);
  const intl29 = util.intl;
  obj10.fullPrompt = intl29.string(_modDef4381.XjxQh4);
  const intl30 = util.intl;
  obj10.name = intl30.string(_modDef4381["9hOKkm"]);
  items[9] = obj10;
  const obj11 = {
    id: "kd-tracker",
    category: "overlay_widget",
    shortPrompt: null,
    fullPrompt: null,
    name: null,
    authorAvatarSeed: "7",
  };
  const intl31 = util.intl;
  obj11.shortPrompt = intl31.string(_modDef4381.tqEROk);
  const intl32 = util.intl;
  obj11.fullPrompt = intl32.string(_modDef4381.yym7Yj);
  const intl33 = util.intl;
  obj11.name = intl33.string(_modDef4381.vRpB6m);
  items[10] = obj11;
  return items;
}
