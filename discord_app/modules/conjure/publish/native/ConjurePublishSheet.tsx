// discord_app/modules/conjure/publish/native/ConjurePublishSheet.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import native from "../../../../design/void/native.tsx";
import _modDef4499 from "../../intl/ConjureUntranslated.messages.js";
import ActionSheetActionCreatorsDefault from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import GuildIcon from "../../../guild/native/GuildIcon.tsx";
import conjureAppInServer from "../../projects/conjureAppInServer.tsx";
import useConjurePublishActionDefault from "../useConjurePublishAction.tsx";
import showConjurePublishSheet from "showConjurePublishSheet.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";
import ApplicationStore from "../../../applications/ApplicationStore.tsx";
import UserProfileStore from "../../../user_profile/UserProfileStore.tsx";
import ConjureProjectStore from "../../projects/ConjureProjectStore.tsx";

const GuildIconDefault = GuildIcon;

require = fn;
function hidePublishSheet() {
  ActionSheetActionCreatorsDefault.hideActionSheet(showConjurePublishSheet.CONJURE_PUBLISH_SHEET_KEY);
}
function PublishSheetBody(project) {
  project = project.project;
  const publish = project.publish;
  const tmp3 = publish(9066)();
  const height = tmp3.height;
  let num = 0;
  ({ ref, onLayout } = tmp3);
  if (undefined !== height) {
    num = height;
  }
  const tmp4Result = closure_10(num);
  items = [ApplicationStore, UserProfileStore];
  const items1 = [project, publish.guildId];
  const stateFromStores = project(504).useStateFromStores(
    items,
    () => conjureAppInServer.readConjureBotInGuild(project, publish.guildId),
    items1,
  );
  const context = noop.useContext(tmp(7821));
  let transitionState;
  if (context != null) {
    transitionState = context.transitionState;
  }
  let tmp11 = null == transitionState;
  const obj = project(504);
  if (!tmp11) {
    tmp11 = "visible" === transitionState;
  }
  const obj2 = { open: tmp11, close: hidePublishSheet, placesViewsAsFirstPublish: null };
  const tmpResult = publish(19546);
  obj2.placesViewsAsFirstPublish = project(12848).conjurePlacesViewsAsFirstPublish(
    project.install_scope,
    publish.status,
    stateFromStores,
  );
  const tmp6Result = project(12848);
  ({ review, saveError, disabled, handlePublish, onConjureIcon } = tmpResult(
    project,
    publish,
    project.entryPoint,
    obj2,
  ));
  if (saveError == null) {
    saveError = publish.failure;
  }
  publish(5919)(() => true, review.saving);
  const intl = tmp6(1114).intl;
  if ("adds_surfaces" === review.reason) {
    let NEPcoi = tmp(4499).wnZ4yU;
  } else {
    NEPcoi = tmp(4499).NEPcoi;
  }
  const tmpResultResult = tmpResult(project, publish, project.entryPoint, obj2);
  const obj3 = {
    startExpanded: review.editable,
    keyboardShouldPersistTaps: "handled",
    dismissAccessibilityLabel: intl.string(NEPcoi),
    footer: null,
    children: null,
  };
  const obj4 = { style: tmp4Result.footer, ref, onLayout, children: null };
  let tmp15Result = null;
  if (null != saveError) {
    const obj5 = {
      variant: "body-sm/normal",
      color: "text-feedback-critical",
      accessibilityRole: "alert",
      style: tmp4Result.footerError,
      children: saveError,
    };
    tmp15Result = closure_8(tmp6(5925).Text, obj5);
  }
  const items2 = [tmp15Result];
  const obj6 = { bottom: true, style: tmp4Result.footerBody, children: null };
  let tmp15Result2 = null;
  if (null != review.destination) {
    const obj7 = { destination: review.destination };
    tmp15Result2 = closure_8(PublishDestination, obj7);
  }
  const items3 = [
    tmp15Result2,
    closure_8(project(5939).Button, {
      variant: "primary",
      size: "md",
      text: publish.label,
      disabled,
      loading: review.saving,
      onPress: handlePublish,
    }),
  ];
  obj6.children = items3;
  items2[1] = closure_9(project(7790).SafeAreaPaddingView, obj6);
  obj4.children = items2;
  obj3.footer = closure_9(View, obj4);
  const obj8 = {
    variant: "primary",
    size: "md",
    text: publish.label,
    disabled,
    loading: review.saving,
    onPress: handlePublish,
  };
  const stringResult = intl.string(NEPcoi);
  obj3.children = closure_8(View, {
    style: tmp4Result.content,
    children: closure_8(publish(19553), { review, onConjureIcon }),
  });
  return closure_8(project(7876).ActionSheet, obj3);
}
function PublishDestination(destination) {
  destination = destination.destination;
  const tmp = closure_11();
  if ("server" === destination.type) {
    let name = destination.guild.name;
  } else {
    const intl = util.intl;
    name = intl.string(_modDef4499["11Xr/r"]);
  }
  const obj = { style: tmp.destination, accessible: true, children: null };
  if ("server" === destination.type) {
    const obj2 = { guild: destination.guild, size: GuildIcon.GuildIconSizes.NORMAL };
    let tmp11 = React5(GuildIconDefault, obj2);
    let tmp8 = require;
    let tmp10 = React5;
  } else {
    tmp8 = require;
    const obj3 = { user: destination.user, guildId: "t", size: native.AvatarSizes.NORMAL, accessible: true };
    tmp10 = React5;
    tmp11 = React5(native.Avatar, obj3);
  }
  items = [tmp11];
  const obj4 = { style: tmp.destinationText, children: null };
  const obj5 = { variant: "body-xs/normal", color: "text-subtle", children: null };
  const intl2 = tmp8(1114).intl;
  obj5.children = intl2.string(_modDef4499.XHjO6t);
  const items1 = [
    tmp10(tmp8(5925).Text, obj5),
    tmp10(tmp8(5925).Text, { variant: "body-md/medium", color: "text-strong", lineClamp: 1, children: name }),
  ];
  obj4.children = items1;
  items[1] = React6(View, obj4);
  obj.children = items;
  return React6(View, obj);
}
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: closure_8, jsxs: closure_9 } = jsxProd);
let createStyles = fn(5398);
let closure_10 = createStyles.createStyles((arg0) => {
  const obj = {
    content: { gap: nativeDefault.space.PX_24, paddingBottom: arg0 + nativeDefault.space.PX_24 },
    footer: null,
    footerError: null,
    footerBody: null,
  };
  const obj2 = { gap: nativeDefault.space.PX_24, paddingBottom: arg0 + nativeDefault.space.PX_24 };
  obj.footer = {
    backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGHEST,
    borderTopWidth: 1,
    borderTopColor: nativeDefault.colors.BORDER_SUBTLE,
  };
  const obj3 = {
    backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGHEST,
    borderTopWidth: 1,
    borderTopColor: nativeDefault.colors.BORDER_SUBTLE,
  };
  obj.footerError = { paddingHorizontal: nativeDefault.space.PX_16, paddingTop: nativeDefault.space.PX_12 };
  const obj4 = { paddingHorizontal: nativeDefault.space.PX_16, paddingTop: nativeDefault.space.PX_12 };
  obj.footerBody = {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
    gap: nativeDefault.space.PX_12,
    paddingHorizontal: nativeDefault.space.PX_16,
    paddingVertical: nativeDefault.space.PX_12,
  };
  return obj;
});
createStyles = fn(5398);
let obj3 = {
  destination: { flex: 1, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12 },
  destinationText: null,
};
let obj4 = { flex: 1, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12 };
obj3.destinationText = { flexShrink: 1, gap: nativeDefault.space.PX_4 / 2 };
let closure_11 = createStyles.createStyles(obj3);
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/publish/native/ConjurePublishSheet.tsx");

export default function ConjurePublishSheet(projectId) {
  projectId = projectId.projectId;
  ({ publishOptions, entryPoint } = projectId);
  const tmp = useConjurePublishActionDefault(projectId, publishOptions);
  items = [ConjureProjectStore];
  const items1 = [projectId];
  const stateFromStores = projectId(504).useStateFromStores(
    items,
    () => ConjureProjectStore.getProject(projectId),
    items1,
  );
  importDefault = tmp3;
  const items2 = [null == tmp || null == stateFromStores];
  const effect = noop.useEffect(() => {
    if (closure_1) {
      ActionSheetActionCreatorsDefault.hideActionSheet(showConjurePublishSheet.CONJURE_PUBLISH_SHEET_KEY);
    }
  }, items2);
  let tmp5 = null;
  if (null != tmp) {
    tmp5 = null;
    if (null != stateFromStores) {
      const obj2 = { project: stateFromStores, publish: tmp, entryPoint };
      tmp5 = closure_8(PublishSheetBody, obj2);
    }
  }
  return tmp5;
}
