// _runtime/11344_keepLocalCopy.js
import NativeDocumentPicker from "11345_NativeDocumentPicker.js";
import _mod11347 from "metro/11347__.js";
import _mod11348 from "metro/11348__.js";
import errorCodes from "11349_errorCodes.js";
import _pickDirectory from "11350__pickDirectory.js";
import _pick from "11351__pick.js";
import _saveDocuments from "11353__saveDocuments.js";
import releaseLongTermAccess from "11354_releaseLongTermAccess.js";

export const isKnownType = NativeDocumentPicker.isKnownType;
export const keepLocalCopy = _mod11347.keepLocalCopy;
export const types = _mod11348.types;
export const errorCodes = errorCodes.errorCodes;
export const isErrorWithCode = errorCodes.isErrorWithCode;
export const pickDirectory = _pickDirectory.pickDirectory;
export const pick = _pick.pick;
export const saveDocuments = _saveDocuments.saveDocuments;
export const releaseLongTermAccess = releaseLongTermAccess.releaseLongTermAccess;
export const releaseSecureAccess = releaseLongTermAccess.releaseSecureAccess;
