// _runtime/11301_keepLocalCopy.js
import NativeDocumentPicker from "11302_NativeDocumentPicker.js";
import _mod11304 from "metro/11304__.js";
import _mod11305 from "metro/11305__.js";
import errorCodes from "11306_errorCodes.js";
import _pickDirectory from "11307__pickDirectory.js";
import _pick from "11308__pick.js";
import _saveDocuments from "11310__saveDocuments.js";
import releaseLongTermAccess from "11311_releaseLongTermAccess.js";

export const isKnownType = NativeDocumentPicker.isKnownType;
export const keepLocalCopy = _mod11304.keepLocalCopy;
export const types = _mod11305.types;
export const errorCodes = errorCodes.errorCodes;
export const isErrorWithCode = errorCodes.isErrorWithCode;
export const pickDirectory = _pickDirectory.pickDirectory;
export const pick = _pick.pick;
export const saveDocuments = _saveDocuments.saveDocuments;
export const releaseLongTermAccess = releaseLongTermAccess.releaseLongTermAccess;
export const releaseSecureAccess = releaseLongTermAccess.releaseSecureAccess;
