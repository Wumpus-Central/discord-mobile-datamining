// discord_app/modules/notifications/settings/EffectiveNotifSettings.tsx
import preloaded_user_settings from "../../../../discord_common/js/packages/protos/discord_protos/discord_users/v1/preloaded_user_settings.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";

require = fn;
const z = fn(15628).z;
let obj = {
  value: null,
  source: null,
  explicit: null,
  inherited: null,
  setting_id: null,
  source_setting_id: null,
  legacy_path: null,
};
const z2 = fn(15628).z;
obj.value = z2.boolean();
const z3 = fn(15628).z;
obj.source = z3.enum([
  "legacy_proto",
  "legacy_default",
  "declarative",
  "declarative_sibling",
  "declarative_retired",
  "declarative_predecessor",
]);
const z4 = fn(15628).z;
obj.explicit = z4.boolean();
const z5 = fn(15628).z;
obj.inherited = z5.boolean();
const z6 = fn(15628).z;
const numberResult = z6.number();
obj.setting_id = z6.number().int().positive();
const z7 = fn(15628).z;
const intResult = z6.number().int();
const numberResult1 = z7.number();
const intResult1 = z7.number().int();
obj.source_setting_id = z7.number().int().positive().nullable();
const z8 = fn(15628).z;
const positiveResult = z7.number().int().positive();
obj.legacy_path = z8.string().regex(/^[a-z][a-z_]*\.[a-z][a-z_]*$/);
const objectResult = z.object(obj);
const z9 = fn(15628).z;
const obj2 = {
  contract_version: null,
  account_id: null,
  arm: null,
  legacy_data_version: null,
  declarative_data_version: null,
  preferences: null,
};
const z10 = fn(15628).z;
obj2.contract_version = z10.literal(1);
const z11 = fn(15628).z;
obj2.account_id = z11.string();
const z12 = fn(15628).z;
obj2.arm = z12.literal("treatment");
const z13 = fn(15628).z;
const stringResult = z8.string();
const numberResult2 = z13.number();
obj2.legacy_data_version = z13.number().int().nonnegative();
const z14 = fn(15628).z;
const intResult2 = z13.number().int();
const numberResult3 = z14.number();
obj2.declarative_data_version = z14.number().int().nonnegative();
const z15 = fn(15628).z;
const obj3 = {
  go_live: objectResult,
  voice_channel_activity: objectResult,
  friends_gaming: objectResult,
  custom_status_update: objectResult,
  friend_online: objectResult,
  profile_updates: objectResult,
  server_trending: objectResult,
  reactions: null,
  summary_reminder: null,
  upcoming_server_event: null,
};
const obj4 = { value: null };
const z16 = fn(15628).z;
const intResult3 = z14.number().int();
const numberResult4 = z16.number();
const intResult4 = z16.number().int();
obj4.value = z16.number().int().min(0).max(2);
const minResult = z16.number().int().min(0);
obj3.reactions = objectResult.extend(obj4).optional();
obj3.summary_reminder = objectResult;
obj3.upcoming_server_event = objectResult;
const extendResult = objectResult.extend(obj4);
obj2.preferences = z15.object(obj3).strip();
let closure_3 = z9.object(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/notifications/settings/EffectiveNotifSettings.tsx");

export function parseEffectiveNotifSettings(effectiveSettings) {
  const safeParseResult = closure_3.safeParse(effectiveSettings);
  let data;
  if (safeParseResult.success) {
    const _Object = Object;
    if (Object.keys(safeParseResult.data.preferences).length > 0) {
      data = safeParseResult.data;
    }
  }
  return data;
}
export function legacySourceFingerprint(c2, settings, values) {
  const entries = Object.entries(preferences.preferences);
  return JSON.stringify(
    entries.map((item) => {
      [tmp] = item;
      let tmp3;
      if (values != null) {
        tmp3 = values[tmp2];
      }
      if (null != tmp3) {
        if ("custom_status_update" === tmp) {
          const CustomStatusPushNotificationType = preloaded_user_settings.CustomStatusPushNotificationType;
        } else {
          if ("reactions" === tmp) {
            items = [
              preloaded_user_settings.ReactionNotificationType.NOTIFICATIONS_DISABLED,
              preloaded_user_settings.ReactionNotificationType.ONLY_DMS,
              preloaded_user_settings.ReactionNotificationType.NOTIFICATIONS_ENABLED,
            ];
            let obj = items[tmp3.radio];
          } else {
            obj = { value: tmp3.toggle };
          }
          return obj;
        }
      } else {
        [str4, str5] = str.split(".");
        const replaced = str5.replace(/_([a-z])/g, (arg0, str) => str.toUpperCase());
        const tmp19 = settings[str4.replace(str4, /_([a-z])/g, (arg0, str) => str.toUpperCase())];
        let tmp4;
        if (tmp19 != null) {
          tmp4 = tmp19[replaced];
        }
        return tmp4;
      }
    }),
  );
}
