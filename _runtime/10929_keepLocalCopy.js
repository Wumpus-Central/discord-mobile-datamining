// _runtime/10929_keepLocalCopy.js
import NativeDocumentPicker from "10930_NativeDocumentPicker.js";
import _mod10932 from "metro/10932__.js";
import _mod10933 from "metro/10933__.js";
import errorCodes from "10934_errorCodes.js";
import _pickDirectory from "10935__pickDirectory.js";
import _pick from "10936__pick.js";
import _saveDocuments from "10938__saveDocuments.js";
import releaseLongTermAccess from "10939_releaseLongTermAccess.js";

export const isKnownType = NativeDocumentPicker.isKnownType;
export const keepLocalCopy = _mod10932.keepLocalCopy;
export const types = _mod10933.types;
export const errorCodes = errorCodes.errorCodes;
export const isErrorWithCode = errorCodes.isErrorWithCode;
export const pickDirectory = _pickDirectory.pickDirectory;
export const pick = _pick.pick;
export const saveDocuments = _saveDocuments.saveDocuments;
export const releaseLongTermAccess = releaseLongTermAccess.releaseLongTermAccess;
export const releaseSecureAccess = releaseLongTermAccess.releaseSecureAccess;
