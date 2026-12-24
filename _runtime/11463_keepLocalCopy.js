// _runtime/11463_keepLocalCopy.js
import NativeDocumentPicker from "11464_NativeDocumentPicker.js";
import _mod11466 from "metro/11466__.js";
import _mod11467 from "metro/11467__.js";
import errorCodes from "11468_errorCodes.js";
import _pickDirectory from "11469__pickDirectory.js";
import _pick from "11470__pick.js";
import _saveDocuments from "11472__saveDocuments.js";
import releaseLongTermAccess from "11473_releaseLongTermAccess.js";

export const isKnownType = NativeDocumentPicker.isKnownType;
export const keepLocalCopy = _mod11466.keepLocalCopy;
export const types = _mod11467.types;
export const errorCodes = errorCodes.errorCodes;
export const isErrorWithCode = errorCodes.isErrorWithCode;
export const pickDirectory = _pickDirectory.pickDirectory;
export const pick = _pick.pick;
export const saveDocuments = _saveDocuments.saveDocuments;
export const releaseLongTermAccess = releaseLongTermAccess.releaseLongTermAccess;
export const releaseSecureAccess = releaseLongTermAccess.releaseSecureAccess;
