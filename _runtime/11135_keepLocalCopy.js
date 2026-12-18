// _runtime/11135_keepLocalCopy.js
import NativeDocumentPicker from "11136_NativeDocumentPicker.js";
import _mod11138 from "metro/11138__.js";
import _mod11139 from "metro/11139__.js";
import errorCodes from "11140_errorCodes.js";
import _pickDirectory from "11141__pickDirectory.js";
import _pick from "11142__pick.js";
import _saveDocuments from "11144__saveDocuments.js";
import releaseLongTermAccess from "11145_releaseLongTermAccess.js";

export const isKnownType = NativeDocumentPicker.isKnownType;
export const keepLocalCopy = _mod11138.keepLocalCopy;
export const types = _mod11139.types;
export const errorCodes = errorCodes.errorCodes;
export const isErrorWithCode = errorCodes.isErrorWithCode;
export const pickDirectory = _pickDirectory.pickDirectory;
export const pick = _pick.pick;
export const saveDocuments = _saveDocuments.saveDocuments;
export const releaseLongTermAccess = releaseLongTermAccess.releaseLongTermAccess;
export const releaseSecureAccess = releaseLongTermAccess.releaseSecureAccess;
