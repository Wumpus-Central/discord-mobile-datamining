// _runtime/11005_keepLocalCopy.js
import NativeDocumentPicker from "11006_NativeDocumentPicker.js";
import _mod11008 from "metro/11008__.js";
import _mod11009 from "metro/11009__.js";
import errorCodes from "11010_errorCodes.js";
import _pickDirectory from "11011__pickDirectory.js";
import _pick from "11012__pick.js";
import _saveDocuments from "11014__saveDocuments.js";
import releaseLongTermAccess from "11015_releaseLongTermAccess.js";

export const isKnownType = NativeDocumentPicker.isKnownType;
export const keepLocalCopy = _mod11008.keepLocalCopy;
export const types = _mod11009.types;
export const errorCodes = errorCodes.errorCodes;
export const isErrorWithCode = errorCodes.isErrorWithCode;
export const pickDirectory = _pickDirectory.pickDirectory;
export const pick = _pick.pick;
export const saveDocuments = _saveDocuments.saveDocuments;
export const releaseLongTermAccess = releaseLongTermAccess.releaseLongTermAccess;
export const releaseSecureAccess = releaseLongTermAccess.releaseSecureAccess;
