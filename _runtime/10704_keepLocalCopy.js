// _runtime/10704_keepLocalCopy.js
import NativeDocumentPicker from "10705_NativeDocumentPicker.js";
import _mod10707 from "metro/10707__.js";
import _mod10708 from "metro/10708__.js";
import errorCodes from "10709_errorCodes.js";
import _pickDirectory from "10710__pickDirectory.js";
import _pick from "10711__pick.js";
import _saveDocuments from "10713__saveDocuments.js";
import releaseLongTermAccess from "10714_releaseLongTermAccess.js";

export const isKnownType = NativeDocumentPicker.isKnownType;
export const keepLocalCopy = _mod10707.keepLocalCopy;
export const types = _mod10708.types;
export const errorCodes = errorCodes.errorCodes;
export const isErrorWithCode = errorCodes.isErrorWithCode;
export const pickDirectory = _pickDirectory.pickDirectory;
export const pick = _pick.pick;
export const saveDocuments = _saveDocuments.saveDocuments;
export const releaseLongTermAccess = releaseLongTermAccess.releaseLongTermAccess;
export const releaseSecureAccess = releaseLongTermAccess.releaseSecureAccess;
