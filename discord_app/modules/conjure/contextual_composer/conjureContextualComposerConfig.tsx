// discord_app/modules/conjure/contextual_composer/conjureContextualComposerConfig.tsx
import util from "../../../intl/index.native.tsx";
import _modDef4499 from "../intl/ConjureUntranslated.messages.js";

require = fn;
const obj = {
  profile_widget: null,
  app: null,
  bot: null,
  voice_channel: null,
  overlay: null,
  automod: null,
  personal: null,
  server: null,
};
const obj2 = {
  title: _modDef4499.KSdl8e,
  body: _modDef4499["16yJd1"],
  placeholder: _modDef4499.EHIeGB,
  prefill: _modDef4499["f+cd4r"],
  bullets: null,
};
const items = [_modDef4499.cxedSL, _modDef4499.WrHO5V, _modDef4499.ycJ3Do];
obj2.bullets = items;
obj.profile_widget = obj2;
const obj3 = {
  title: _modDef4499["/pVpCa"],
  body: _modDef4499.kotO1q,
  placeholder: _modDef4499.Ne8jZd,
  prefill: _modDef4499.btK1Ck,
  bullets: null,
};
const items1 = [_modDef4499["0cwJX3"], _modDef4499["Y3YHm+"], _modDef4499.eH3q9k];
obj3.bullets = items1;
obj.app = obj3;
const obj4 = {
  title: _modDef4499.yVtKCT,
  body: _modDef4499.NZEhuA,
  placeholder: _modDef4499.HBpObq,
  prefill: _modDef4499["BQ/FJS"],
  bullets: null,
};
const items2 = [_modDef4499.PmJlyU, _modDef4499["Xxe65+"], _modDef4499["h8ebC/"]];
obj4.bullets = items2;
obj.bot = obj4;
const obj5 = {
  title: _modDef4499.pWK0Ev,
  body: _modDef4499.U3oSGT,
  placeholder: _modDef4499.AzQKnJ,
  prefill: _modDef4499.Nr5B2i,
  bullets: null,
};
const items3 = [_modDef4499["nf+QXw"], _modDef4499.JLlEDA, _modDef4499.OkQlBh];
obj5.bullets = items3;
obj.voice_channel = obj5;
const obj6 = {
  title: _modDef4499.x1uCmM,
  body: _modDef4499.hLY28w,
  placeholder: _modDef4499.HENdNZ,
  prefill: _modDef4499.E8DI0L,
  bullets: null,
};
const items4 = [_modDef4499["3y+vV3"], _modDef4499["1wrKlB"], _modDef4499.cIHsG9];
obj6.bullets = items4;
obj.overlay = obj6;
const obj7 = {
  title: _modDef4499["yJe+lV"],
  body: _modDef4499.o6IWKC,
  placeholder: _modDef4499.JrTFEz,
  prefill: _modDef4499.AR3q1A,
  bullets: null,
};
const items5 = [_modDef4499.n6eCKV, _modDef4499.F9JYR9, _modDef4499["9MA9QB"]];
obj7.bullets = items5;
obj.automod = obj7;
const obj8 = {
  title: _modDef4499.bAWxcH,
  body: _modDef4499.WHVhep,
  placeholder: _modDef4499.vEkenh,
  prefill: _modDef4499.oIRouX,
  bullets: null,
};
const items6 = [_modDef4499["0DrghP"], _modDef4499.skGx4Q, _modDef4499.RRVoWR];
obj8.bullets = items6;
obj.personal = obj8;
const obj9 = {
  title: _modDef4499.G0N35R,
  body: _modDef4499.JMKCxT,
  placeholder: _modDef4499["8NeF2H"],
  prefill: _modDef4499.GwjhRy,
  bullets: null,
};
const items7 = [_modDef4499.VWpGcC, _modDef4499.hxJ6rv, _modDef4499.HqodCQ];
obj9.bullets = items7;
obj.server = obj9;
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/contextual_composer/conjureContextualComposerConfig.tsx");

export function getConjureContextualComposerConfig(surface) {
  return obj[surface];
}
export function getConjureContextualComposerPrefill(surface) {
  const intl = util.intl;
  return "" + intl.string(obj[surface].prefill) + " ";
}
