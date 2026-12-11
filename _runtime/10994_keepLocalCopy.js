// _runtime/10994_keepLocalCopy.js
import NativeDocumentPicker from "10995_NativeDocumentPicker.js";
import _mod10997 from "metro/10997__.js";
import _mod10998 from "metro/10998__.js";
import errorCodes from "10999_errorCodes.js";
import _pickDirectory from "11000__pickDirectory.js";
import _pick from "11001__pick.js";
import _saveDocuments from "11003__saveDocuments.js";
import releaseLongTermAccess from "11004_releaseLongTermAccess.js";

export const isKnownType = NativeDocumentPicker.isKnownType;
export const keepLocalCopy = _mod10997.keepLocalCopy;
export const types = _mod10998.types;
export const errorCodes = errorCodes.errorCodes;
export const isErrorWithCode = errorCodes.isErrorWithCode;
export const pickDirectory = _pickDirectory.pickDirectory;
export const pick = _pick.pick;
export const saveDocuments = _saveDocuments.saveDocuments;
export const releaseLongTermAccess = releaseLongTermAccess.releaseLongTermAccess;
export const releaseSecureAccess = releaseLongTermAccess.releaseSecureAccess;
