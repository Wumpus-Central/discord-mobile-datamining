// _runtime/11460_keepLocalCopy.js
import NativeDocumentPicker from "11461_NativeDocumentPicker.js";
import _mod11463 from "metro/11463__.js";
import _mod11464 from "metro/11464__.js";
import errorCodes from "11465_errorCodes.js";
import _pickDirectory from "11466__pickDirectory.js";
import _pick from "11467__pick.js";
import _saveDocuments from "11469__saveDocuments.js";
import releaseLongTermAccess from "11470_releaseLongTermAccess.js";

export const isKnownType = NativeDocumentPicker.isKnownType;
export const keepLocalCopy = _mod11463.keepLocalCopy;
export const types = _mod11464.types;
export const errorCodes = errorCodes.errorCodes;
export const isErrorWithCode = errorCodes.isErrorWithCode;
export const pickDirectory = _pickDirectory.pickDirectory;
export const pick = _pick.pick;
export const saveDocuments = _saveDocuments.saveDocuments;
export const releaseLongTermAccess = releaseLongTermAccess.releaseLongTermAccess;
export const releaseSecureAccess = releaseLongTermAccess.releaseSecureAccess;
