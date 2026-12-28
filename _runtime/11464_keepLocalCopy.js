// _runtime/11464_keepLocalCopy.js
import NativeDocumentPicker from "11465_NativeDocumentPicker.js";
import _mod11467 from "metro/11467__.js";
import _mod11468 from "metro/11468__.js";
import errorCodes from "11469_errorCodes.js";
import _pickDirectory from "11470__pickDirectory.js";
import _pick from "11471__pick.js";
import _saveDocuments from "11473__saveDocuments.js";
import releaseLongTermAccess from "11474_releaseLongTermAccess.js";

export const isKnownType = NativeDocumentPicker.isKnownType;
export const keepLocalCopy = _mod11467.keepLocalCopy;
export const types = _mod11468.types;
export const errorCodes = errorCodes.errorCodes;
export const isErrorWithCode = errorCodes.isErrorWithCode;
export const pickDirectory = _pickDirectory.pickDirectory;
export const pick = _pick.pick;
export const saveDocuments = _saveDocuments.saveDocuments;
export const releaseLongTermAccess = releaseLongTermAccess.releaseLongTermAccess;
export const releaseSecureAccess = releaseLongTermAccess.releaseSecureAccess;
