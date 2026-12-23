// discord_app/modules/conjure/app_hover_card/native/ConjureAppProfileSheet.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import ActionSheetActionCreatorsDefault from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import conjureSharedProjectSurfaces from "../../share/conjureSharedProjectSurfaces.tsx";
import useConjureSharedProjectFrameDefault from "../../share/useConjureSharedProjectFrame.tsx";
import openConjureAppProfileSheet from "openConjureAppProfileSheet.tsx";
import useConjureProjectPeople from "../../projects/useConjureProjectPeople.tsx";
import ConjureAppProfileCreatorDefault from "ConjureAppProfileCreator.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";
import SelectedChannelStore from "../../../../stores/SelectedChannelStore.tsx";

require = fn;
function hideSheet() {
  ActionSheetActionCreatorsDefault.hideActionSheet(openConjureAppProfileSheet.CONJURE_APP_PROFILE_SHEET_KEY);
}
function ReadyProfileSheetContent(arg0) {
  ({ shared, guildId, channelId } = arg0);
  _require = undefined;
  importDefault = undefined;
  ({ ticket, linkRemix, onCoverError } = arg0);
  if (channelId == null) {
    channelId = SelectedChannelStore.getChannelId();
  }
  if (channelId == null) {
    channelId = null;
  }
  const tmp5 = useConjureSharedProjectFrameDefault(shared.project, shared.application, { guildId, channelId });
  _require = tmp5;
  importDefault = noop.useRef(false);
  items = [tmp5];
  const effect = noop.useEffect(() => {
    let current = null == closure_0;
    if (!current) {
      current = ref.current;
    }
    if (!current) {
      ref.current = true;
      ActionSheetActionCreatorsDefault.hideActionSheet(openConjureAppProfileSheet.CONJURE_APP_PROFILE_SHEET_KEY);
      closure_0();
    }
  }, items);
  if (null != tmp5) {
    let obj = {
      style: tmp.state,
      children: closure_6(require("ActivityIndicator/ActivityIndicator").ActivityIndicator, {}),
    };
    let tmp10 = closure_6(View, obj);
  } else {
    const obj2 = { accessibilityViewIsModal: true, onAccessibilityEscape: hideSheet, children: null };
    const obj3 = { shared, guildId, channelId, ticket, onClose: hideSheet };
    const items1 = [closure_6(tmp3(12832), obj3)];
    const obj4 = {
      application: shared.application,
      coverURL: null,
      onCoverError,
      onClose: hideSheet,
      types: [],
      hasFullDescription: true,
      actions: null,
      footer: null,
    };
    const obj5 = { spacing: tmp3(575).space.PX_16, children: null };
    const obj6 = { shared };
    const items2 = [closure_6(require("ConjureRecipientFrame").ConjureShareIncludes, obj6)];
    const obj7 = { remixProject: null, editProject: null, guildId, linkRemix, onClose: hideSheet };
    items2[1] = closure_6(tmp3(12852), obj7);
    obj5.children = items2;
    obj4.actions = closure_7(require("Stack/Stack").Stack, obj5);
    const obj8 = { project: shared.project, guildId };
    obj4.footer = closure_6(Creator, obj8);
    items1[1] = closure_6(tmp3(12828), obj4);
    obj2.children = items1;
    tmp10 = closure_7(View, obj2);
    const tmp3Result = tmp3(12828);
  }
  return tmp10;
}
function Creator(arg0) {
  ({ project, guildId } = arg0);
  const creator = useConjureProjectPeople.useConjureProjectPeople(project).creator;
  let tmp2 = null;
  if (null != creator) {
    const obj2 = { creator, guildId, onClose: hideSheet };
    tmp2 = timestampProducer(ConjureAppProfileCreatorDefault, obj2);
  }
  return tmp2;
}
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: closure_6, jsxs: metroImportDefault } = jsxProd);
const createStyles = fn(5396);
let obj2 = { state: { alignItems: "center", paddingVertical: nativeDefault.space.PX_24 }, notice: { flexShrink: 1 } };
let closure_8 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/app_hover_card/native/ConjureAppProfileSheet.tsx");

export default function ConjureAppProfileSheet(ticket) {
  ticket = ticket.ticket;
  let project;
  let project1;
  ({ applicationId, guildId, channelId } = ticket);
  const tmp = closure_8();
  const tmp4 = project(project1[8])(applicationId, ticket);
  project = null;
  if ("ready" === tmp4.type) {
    project = tmp4.project;
  }
  project1 = null;
  if ("ready" === tmp4.type) {
    project1 = null;
    if (tmp4.canRemix) {
      project1 = tmp4.project;
    }
  }
  items = [project1, ticket];
  const items1 = [project];
  const memo = noop.useMemo(() => ({ project: project1, ticket }), items);
  const memo1 = noop.useMemo(() => {
    let supported_surfaces;
    if (project != null) {
      supported_surfaces = project.supported_surfaces;
    }
    if (supported_surfaces == null) {
      supported_surfaces = [];
    }
    return conjureSharedProjectSurfaces.conjureSharedProjectTypes(supported_surfaces);
  }, items1);
  if ("ready" === tmp4.type) {
    let application = tmp4.application;
  } else {
    application = null;
  }
  ({ coverURL, onCoverError } = project(project1[10])(application));
  const type = tmp4.type;
  if ("loading" === type) {
    const obj2 = { style: tmp.state, children: closure_6(ticket(tmp3[11]).ActivityIndicator, {}) };
    let children = closure_6(View, obj2);
  } else {
    if ("unavailable" !== type) {
      if ("no_access" !== type) {
        if ("expired" !== type) {
          if ("info_only" === type) {
            const obj = {
              application: tmp4.application,
              coverURL,
              onCoverError,
              onClose: hideSheet,
              types: memo1,
              hasFullDescription: true,
              actions: null,
            };
            const obj3 = { variant: "body-sm/normal", color: "text-muted", children: null };
            const intl = ticket(tmp3[15]).intl;
            obj3.children = intl.string(tmp2(tmp3[16])["2DSRxV"]);
            obj.actions = closure_6(ticket(tmp3[14]).Text, obj3);
            children = closure_6(tmp2(tmp3[17]), obj);
            const tmp2Result = tmp2(tmp3[17]);
          } else if ("ready" === type) {
            const obj4 = { shared: tmp4, guildId, channelId, ticket, linkRemix: memo, onCoverError };
            children = closure_6(ReadyProfileSheetContent, obj4);
          }
        }
      }
    }
    const obj5 = {
      direction: "horizontal",
      spacing: tmp2(tmp3[5]).space.PX_8,
      align: "center",
      justify: "center",
      style: tmp.state,
      children: null,
    };
    const obj6 = { size: "sm", color: tmp2(tmp3[5]).colors.TEXT_MUTED };
    const items2 = [closure_6(ticket(tmp3[13]).LockIcon, obj6)];
    const obj7 = { variant: "body-sm/medium", color: "text-muted", style: tmp.notice, children: null };
    const intl2 = ticket(tmp3[15]).intl;
    if ("expired" === tmp4.type) {
      let mQma36 = tmp2(tmp3[16]).wahvH2;
    } else {
      mQma36 = tmp2(tmp3[16]).mQma36;
    }
    obj7.children = intl2.string(mQma36);
    items2[1] = closure_6(ticket(tmp3[14]).Text, obj7);
    obj5.children = items2;
    children = closure_7(ticket(tmp3[12]).Stack, obj5);
  }
  let handleDisabled = "info_only" === tmp4.type;
  if (handleDisabled) {
    handleDisabled = null != coverURL;
  }
  return closure_6(ticket(project1[18]).ActionSheet, { startExpanded: true, handleDisabled, children });
}
