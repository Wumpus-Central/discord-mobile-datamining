// discord_app/modules/guild_communication_disabled/native/GuildEnableCommunicationAlert.tsx
import AnalyticsUtilsDefault from "../../../utils/AnalyticsUtils.tsx";
import CountDownDefault from "../../../components_native/common/CountDown.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";
import UserStore from "../../../stores/UserStore.tsx";

const require = fn;
const View = fn(17).View;
const GuildDisableCommunicationConstants = fn(5225);
({
  CLEAR_COMMUNICATION_DISABLED_MODAL_NAME: metroImportDefault,
  GUILD_COMMUNICATION_DISABLED_RESOURCE_LINK: closure_8,
} = GuildDisableCommunicationConstants);
const Constants = fn(1071);
({ AnalyticEvents: closure_9, Fonts } = Constants);
const jsxProd = fn(21);
({ jsx: closure_10, jsxs: closure_11 } = jsxProd);
const createStyles = fn(5310);
let closure_12 = createStyles.createStyles({
  wrapper: { padding: 16 },
  body: { paddingTop: 16 },
  description: { lineHeight: 18 },
  cta: { paddingTop: 8 },
  countdown: { fontFamily: Fonts.PRIMARY_SEMIBOLD },
});
const size = fn(2);
const result = size.fileFinishedImporting(
  "modules/guild_communication_disabled/native/GuildEnableCommunicationAlert.tsx",
);

export default function GuildEnableCommunicationAlert(guildId) {
  guildId = guildId.guildId;
  const userId = guildId.userId;
  const merged = Object.assign(guildId, Object.assign({ guildId: 0, userId: 0, onCancel: 0 }));
  _slicedToArray = async function _handleConfirmRemoveTimeout() {
    await v2(12664).setCommunicationDisabledDuration(guildId, userId);
    const obj10 = { text: null, variant: "success" };
    const intl2 = tmp3(1114).intl;
    obj10.text = intl2.string(tmp3(1114).t["/Mmbfv"]);
    v2(6022).open("GUILD_ENABLE_COMMUNICATION_SUCCESS", obj10);
    await "IconComponent";
    const obj7 = { text: null, variant: "critical" };
    const intl = tmp3(1114).intl;
    obj7.text = intl.string(tmp3(1114).t.fEptJP);
    v2(6022).open("GUILD_ENABLE_COMMUNICATION_ERROR", obj7);
  };
  const tmp2 = closure_12();
  dependencyMap = tmp2;
  closure_3 = _slicedToArray(userId(8563)(userId, guildId), 1)[0];
  userId(5840)(() => {
    AnalyticsUtilsDefault.track(constants.OPEN_MODAL, { type, guild_id: guildId, other_user_id: userId });
  });
  const obj = {};
  const merged1 = Object.assign(merged);
  let intl = guildId(1114).intl;
  obj.title = intl.string(guildId(1114).t["+ZD3ou"]);
  obj.style = tmp2.wrapper;
  let intl2 = guildId(1114).intl;
  obj.cancelText = intl2.string(guildId(1114).t["ETE/oC"]);
  let onClose;
  if (merged != null) {
    onClose = merged.onClose;
  }
  obj.onClose = onClose;
  obj.onCancel = guildId.onCancel;
  const intl3 = tmp9(1114).intl;
  obj.confirmText = intl3.string(guildId(1114).t.qXtNtS);
  obj.onConfirm = function handleConfirmRemoveTimeout() {
    const self = this;
    const apply = closure_4.apply;
    if (typeof apply === "unknown") {
      let applyArgumentsResult = HermesBuiltin.applyArguments(self);
    } else {
      applyArgumentsResult = apply(self, arguments);
    }
    return applyArgumentsResult;
  };
  const obj2 = { style: tmp2.body, children: null };
  const obj3 = { style: tmp2.description, variant: "body-sm/medium", children: null };
  const intl4 = tmp9(1114).intl;
  const user = UserStore.getUser(userId);
  const tmp7 = userId(5863);
  let str = userId(5926).getName(guildId, null, user);
  if (str == null) {
    str = "";
  }
  obj3.children = intl4.format(guildId(1114).t["t+abNU"], {
    username: str,
    countdown(arg0) {
      let num = 0;
      if (null != closure_3) {
        const _Date = Date;
        num = new Date(closure_3);
      }
      return refs(CountDownDefault, { style: countdown.countdown, deadline: num, withUnits: true });
    },
  });
  items = [closure_10(guildId(5831).Text, obj3)];
  const obj5 = { style: null, variant: "body-sm/medium", children: null };
  const items1 = [,];
  ({ cta: arr2[0], description: arr2[1] } = tmp2);
  obj5.style = items1;
  const intl5 = tmp9(1114).intl;
  obj5.children = intl5.format(guildId(1114).t.KtENkK, { link });
  items[1] = closure_10(guildId(5831).Text, obj5);
  obj2.children = items;
  obj.children = closure_11(View, obj2);
  return closure_10(tmp7, obj);
}
