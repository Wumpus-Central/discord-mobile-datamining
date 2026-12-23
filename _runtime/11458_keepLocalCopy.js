// _runtime/11458_keepLocalCopy.js
import NativeDocumentPicker from "11459_NativeDocumentPicker.js";
import _mod11461 from "metro/11461__.js";
import _mod11462 from "metro/11462__.js";
import errorCodes from "11463_errorCodes.js";
import _pickDirectory from "11464__pickDirectory.js";
import _pick from "11465__pick.js";
import _saveDocuments from "11467__saveDocuments.js";
import releaseLongTermAccess from "11468_releaseLongTermAccess.js";

export const isKnownType = NativeDocumentPicker.isKnownType;
export const keepLocalCopy = _mod11461.keepLocalCopy;
export const types = _mod11462.types;
export const errorCodes = errorCodes.errorCodes;
export const isErrorWithCode = errorCodes.isErrorWithCode;
export const pickDirectory = _pickDirectory.pickDirectory;
export const pick = _pick.pick;
export const saveDocuments = _saveDocuments.saveDocuments;
export const releaseLongTermAccess = releaseLongTermAccess.releaseLongTermAccess;
export const releaseSecureAccess = releaseLongTermAccess.releaseSecureAccess;
