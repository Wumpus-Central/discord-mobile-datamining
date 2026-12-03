// discord_app/modules/billing/native/ACOMExperiments.tsx
import ApexExperiment_mod from "../../experiments/apex/index.tsx";
import size from "../../../../_runtime/metro/00002__.js";

let ApexExperiment = ApexExperiment_mod;
const obj = { name: "2026-06-otp-acom-order", kind: "user", defaultConfig: { enabled: false }, variations: null };
const obj2 = { 1: null };
obj2[1] = { enabled: true };
obj.variations = obj2;
const apexExperiment = ApexExperiment.createApexExperiment(obj);
let ApexExperiment = ApexExperiment_mod;
const obj3 = { name: "2026-06-gift-acom-order", kind: "user", defaultConfig: { enabled: false }, variations: null };
const obj4 = { 1: null };
obj4[1] = { enabled: true };
obj3.variations = obj4;
const apexExperiment1 = ApexExperiment.createApexExperiment(obj3);
let ApexExperiment = ApexExperiment_mod;
const obj5 = {
  name: "2026-10-ios-iap-transaction-apply",
  kind: "user",
  defaultConfig: { enabled: false },
  variations: null,
};
const obj6 = { 1: null };
obj6[1] = { enabled: true };
obj5.variations = obj6;
const apexExperiment2 = ApexExperiment.createApexExperiment(obj5);
let ApexExperiment = ApexExperiment_mod;
const obj7 = { name: "2026-10-nitro-gift-acom", kind: "user", defaultConfig: { enabled: false }, variations: null };
const obj8 = { 1: null };
obj8[1] = { enabled: true };
obj7.variations = obj8;
const apexExperiment3 = ApexExperiment.createApexExperiment(obj7);
const result = size.fileFinishedImporting("modules/billing/native/ACOMExperiments.tsx");

export const OTPACOMOrderExperiment = apexExperiment;
export const GiftACOMOrderExperiment = apexExperiment1;
export const IAPTransactionApplyExperiment = apexExperiment2;
export const NitroGiftACOMExperiment = apexExperiment3;
