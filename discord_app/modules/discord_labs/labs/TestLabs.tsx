// discord_app/modules/discord_labs/labs/TestLabs.tsx
import _modDef2238 from "TestLabs.messages.js";
import _modDef16096 from "../../../../_runtime/metro/16096__.js";
import createLab_mod from "../createLab.tsx";

const obj = {};
const obj2 = { labId: "test-image", experiment: null, isTreatment: null };
let createLab = createLab_mod;
let ApexExperiment = fn(1456);
const obj4 = { name: "2026-12-labs-test", kind: "user", defaultConfig: { enabled: false }, variations: null };
const obj5 = { 1: null };
obj5[1] = { enabled: true };
obj4.variations = obj5;
obj2.experiment = ApexExperiment.createApexExperiment(obj4);
obj2.isTreatment = function isTreatment(enabled) {
  return enabled.enabled;
};
const merged = Object.assign(createLab(obj2));
const obj6 = {
  name: _modDef2238.xRffm6,
  description: _modDef2238.VRqob5,
  visual: { type: "image", src: _modDef16096, alt: _modDef2238.ipB042, caption: _modDef2238["k2/+lR"] },
  changes: _modDef2238.zmk81A,
  learnMoreUrl: "https://support.discord.com",
  details: _modDef2238["z8EBS/"],
  platforms: ["desktop"],
};
obj.content = obj6;
const items = [obj];
const obj8 = {};
const obj9 = { labId: "test-long-copy", experiment: null, isTreatment: null };
let createLab = createLab_mod;
ApexExperiment = fn(1456);
const obj11 = {
  name: "2026-11-labs-test-long-copy",
  kind: "user",
  defaultConfig: { enabled: false },
  variations: null,
};
const obj12 = { 1: null };
obj12[1] = { enabled: true };
obj11.variations = obj12;
obj9.experiment = ApexExperiment.createApexExperiment(obj11);
obj9.isTreatment = function isTreatment(enabled) {
  return enabled.enabled;
};
const merged1 = Object.assign(createLab(obj9));
const obj7 = { type: "image", src: _modDef16096, alt: _modDef2238.ipB042, caption: _modDef2238["k2/+lR"] };
obj8.content = {
  name: _modDef2238.DJFf84,
  description: _modDef2238.lWLqMp,
  changes: _modDef2238.nDFUWV,
  details: _modDef2238["032RyX"],
  platforms: ["desktop"],
};
items[1] = obj8;
const size = fn(2);
const result = size.fileFinishedImporting("modules/discord_labs/labs/TestLabs.tsx");

export const TEST_LABS = items;
