// _runtime/10939_keepLocalCopy.js
import NativeDocumentPicker from "10940_NativeDocumentPicker.js";
import _mod10942 from "metro/10942__.js";
import _mod10943 from "metro/10943__.js";
import errorCodes from "10944_errorCodes.js";
import _pickDirectory from "10945__pickDirectory.js";
import _pick from "10946__pick.js";
import _saveDocuments from "10948__saveDocuments.js";
import releaseLongTermAccess from "10949_releaseLongTermAccess.js";

export const isKnownType = NativeDocumentPicker.isKnownType;
export const keepLocalCopy = _mod10942.keepLocalCopy;
export const types = _mod10943.types;
export const errorCodes = errorCodes.errorCodes;
export const isErrorWithCode = errorCodes.isErrorWithCode;
export const pickDirectory = _pickDirectory.pickDirectory;
export const pick = _pick.pick;
export const saveDocuments = _saveDocuments.saveDocuments;
export const releaseLongTermAccess = releaseLongTermAccess.releaseLongTermAccess;
export const releaseSecureAccess = releaseLongTermAccess.releaseSecureAccess;
