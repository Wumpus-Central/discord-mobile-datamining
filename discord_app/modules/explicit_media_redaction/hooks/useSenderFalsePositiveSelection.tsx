// discord_app/modules/explicit_media_redaction/hooks/useSenderFalsePositiveSelection.tsx
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";

const size = fn(2);
const result = size.fileFinishedImporting("modules/explicit_media_redaction/hooks/useSenderFalsePositiveSelection.tsx");

export function getReportedAttachments(arr, arg1) {
  closure_0 = arg1;
  const found = arr.filter((id) => mapped.includes(id.id));
  return { attachmentIds: found.map((id) => id.id), filenames: found.map((filename) => filename.filename) };
}
export function getInitialSelection(arg0) {
  if (1 === arg0.length) {
    items = [arg0[0].id];
    let items1 = items;
  } else {
    items1 = [];
  }
  return items1;
}
export function getSubmittedAttachments(arr, arg1, arg2) {
  let mapped = arg1;
  if (!arg2) {
    mapped = arr.map((id) => id.id);
  }
  const found = arr.filter((id) => mapped.includes(id.id));
  return { attachmentIds: found.map((id) => id.id), filenames: found.map((filename) => filename.filename) };
}
export function useSenderFalsePositiveSelection(attachments, requiresSelection) {
  _slicedToArray = attachments;
  noop = requiresSelection;
  const tmp = _slicedToArray(
    noop.useState(() => {
      if (1 === attachments.length) {
        items = [attachments[0].id];
        let items1 = items;
      } else {
        items1 = [];
      }
      return items1;
    }),
    2,
  );
  const selectedIds = tmp[0];
  items = [attachments, requiresSelection, selectedIds];
  const memo = noop.useMemo(() => {
    let mapped = first;
    if (!closure_1) {
      mapped = attachments.map((id) => id.id);
    }
    const found = attachments.filter((id) => mapped.includes(id.id));
    return { attachmentIds: found.map((id) => id.id), filenames: found.map((filename) => filename.filename) };
  }, items);
  return {
    selectedIds,
    setSelectedIds: tmp[1],
    reported: memo,
    needsSelection: requiresSelection,
    hasSelection: memo.attachmentIds.length > 0,
  };
}
