// _runtime/11407_keepLocalCopy.js
import NativeDocumentPicker from "11408_NativeDocumentPicker.js";
import _mod11410 from "metro/11410__.js";
import _mod11411 from "metro/11411__.js";
import errorCodes from "11412_errorCodes.js";
import _pickDirectory from "11413__pickDirectory.js";
import _pick from "11414__pick.js";
import _saveDocuments from "11416__saveDocuments.js";
import releaseLongTermAccess from "11417_releaseLongTermAccess.js";

export const isKnownType = NativeDocumentPicker.isKnownType;
export const keepLocalCopy = _mod11410.keepLocalCopy;
export const types = _mod11411.types;
export const errorCodes = errorCodes.errorCodes;
export const isErrorWithCode = errorCodes.isErrorWithCode;
export const pickDirectory = _pickDirectory.pickDirectory;
export const pick = _pick.pick;
export const saveDocuments = _saveDocuments.saveDocuments;
export const releaseLongTermAccess = releaseLongTermAccess.releaseLongTermAccess;
export const releaseSecureAccess = releaseLongTermAccess.releaseSecureAccess;
