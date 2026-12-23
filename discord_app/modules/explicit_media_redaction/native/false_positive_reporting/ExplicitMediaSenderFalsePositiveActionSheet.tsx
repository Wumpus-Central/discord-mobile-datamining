// discord_app/modules/explicit_media_redaction/native/false_positive_reporting/ExplicitMediaSenderFalsePositiveActionSheet.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import ExplicitMediaFalsePositiveActionSheet from "ExplicitMediaFalsePositiveActionSheet.tsx";
import ExplicitMediaRedactionActionCreators from "../../ExplicitMediaRedactionActionCreators.tsx";
import ExplicitMediaFalsePositiveActionCreatorsDefault from "../../ExplicitMediaFalsePositiveActionCreators.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";
import ExplicitMediaStore from "../../ExplicitMediaStore.tsx";

require = fn;
const View = fn(17).View;
let closure_6 = fn(6728).EXPLICIT_MEDIA_SENDER_FALSE_POSITIVE_ACTION_SHEET_KEY;
const jsx = fn(21).jsx;
const createStyles = fn(5398);
let obj2 = { selection: { width: "100%", marginTop: nativeDefault.space.PX_16 } };
let closure_8 = createStyles.createStyles(obj2);
const size = fn(2);
let result = size.fileFinishedImporting(
  "modules/explicit_media_redaction/native/false_positive_reporting/ExplicitMediaSenderFalsePositiveActionSheet.tsx",
);

export default function ExplicitMediaObscuredFalsePositiveActionSheet(channelId) {
  channelId = channelId.channelId;
  const messageId = channelId.messageId;
  dependencyMap = undefined;
  noop = undefined;
  c4 = undefined;
  let reportFalsePositive;
  items = [reportFalsePositive];
  const stateFromStores = channelId(563).useStateFromStores(items, () =>
    ExplicitMediaStore.getFpMessageInfo(messageId),
  );
  let obj = channelId(563);
  const tmp4 = closure_8();
  const senderFalsePositiveSelection = channelId(13071).useSenderFalsePositiveSelection(
    stateFromStores.attachments,
    channelId.requiresSelection,
  );
  ({ selectedIds: c2, setSelectedIds: c3, reported: c4, needsSelection, hasSelection } = senderFalsePositiveSelection);
  const obj2 = channelId(13071);
  const explicitMediaActions = channelId(12569).useExplicitMediaActions({
    onSuccess() {
      ExplicitMediaFalsePositiveActionSheet.handleSuccess(closure_6);
      const result = ExplicitMediaFalsePositiveActionCreatorsDefault.disableFalsePositiveButton(channelId, messageId);
    },
    onError() {
      return channelId(_undefined[10]).handleError();
    },
    report() {
      return ExplicitMediaRedactionActionCreators.reportFailedSendFalsePositive(
        channelId,
        messageId,
        _undefined2.attachmentIds,
        _undefined2.filenames,
      );
    },
  });
  reportFalsePositive = explicitMediaActions.reportFalsePositive;
  const isReportFalsePositiveLoading = explicitMediaActions.isReportFalsePositiveLoading;
  if (stateFromStores.attachments.length <= 0) {
    messageId(5834).hideActionSheet();
    const obj5 = messageId(5834);
  }
  const items1 = [reportFalsePositive];
  const callback = noop.useCallback(() => {
    reportFalsePositive();
  }, items1);
  const obj6 = {
    channelId,
    messageId,
    isReportFalsePositiveLoading,
    isConfirmDisabled: !hasSelection,
    onConfirmPress: callback,
    analyticsContext: channelId(8851).TrackMediaRedactionContext.EXPLICIT_MEDIA_SENDER_FALSE_POSITIVE_FLOW,
    children: null,
  };
  if (needsSelection) {
    const obj7 = { style: tmp4.selection, children: null };
    const obj8 = { title: null, hasIcons: false, children: null };
    const intl = tmp(1114).intl;
    obj8.title = intl.string(tmp(1114).t.hP4wbN);
    const attachments = stateFromStores.attachments;
    obj8.children = attachments.map((filename) => {
      closure_0 = filename;
      return jsx(
        channelId(_undefined[17]).TableCheckboxRow,
        {
          label: filename.filename,
          checked: _undefined.includes(filename.id),
          disabled: isReportFalsePositiveLoading,
          onPress(arg0) {
            const id = arg0;
            return closure_1_3((arr) => {
              if (id) {
                items = [];
                items[HermesBuiltin.arraySpread(arr, 0)] = id.id;
                let found = items;
              } else {
                found = arr.filter((item) => item !== id.id);
              }
              return found;
            });
          },
        },
        filename.id,
      );
    });
    obj7.children = jsx(tmp(7113).TableRowGroup, { title: null, hasIcons: false, children: null });
    needsSelection = <c4 style={tmp4.selection}>{null}</c4>;
  }
  obj6.children = needsSelection;
  return jsx(channelId(12570).ExplicitMediaFalsePositiveActionSheet, {
    channelId,
    messageId,
    isReportFalsePositiveLoading,
    isConfirmDisabled: !hasSelection,
    onConfirmPress: callback,
    analyticsContext: channelId(8851).TrackMediaRedactionContext.EXPLICIT_MEDIA_SENDER_FALSE_POSITIVE_FLOW,
    children: null,
  });
}
