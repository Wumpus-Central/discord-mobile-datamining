// === Module 8086: AgeVerificationRateLimitExperiment ===

// Module 8086 (AgeVerificationRateLimitExperiment)
import SafetyHubUtils from "SafetyHubUtils" /* 8034 */;
import ApexExperiment from "ApexExperiment" /* 1453 */;
import size from "module_2" /* 2 */;

const obj = { kind: "user", name: "2026-12-age-verification-rate-limit-ux", defaultConfig: { enabled: false }, variations: null };
let obj2 = { 1: null };
obj2[1] = { enabled: true };
obj.variations = obj2;
const config = ApexExperiment.createApexExperiment(obj);
let result = size.fileFinishedImporting("modules/age_assurance/AgeVerificationRateLimitExperiment.tsx");

export function isAgeVerificationRateLimitUxEnabled(age_verification_rate_limit) {
  const result = SafetyHubUtils.isCurrentUserSuspended();
  let enabled = !result;
  if (!result) {
    const obj2 = { location: age_verification_rate_limit };
    enabled = config.getConfig(obj2).enabled;
  }
  return enabled;
}