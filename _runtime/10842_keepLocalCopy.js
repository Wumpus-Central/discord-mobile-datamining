// _runtime/10842_keepLocalCopy.js
import NativeDocumentPicker from "10843_NativeDocumentPicker.js";
import _mod10845 from "metro/10845__.js";
import _mod10846 from "metro/10846__.js";
import errorCodes from "10847_errorCodes.js";
import _pickDirectory from "10848__pickDirectory.js";
import _pick from "10849__pick.js";
import _saveDocuments from "10851__saveDocuments.js";
import releaseLongTermAccess from "10852_releaseLongTermAccess.js";

export const isKnownType = NativeDocumentPicker.isKnownType;
export const keepLocalCopy = _mod10845.keepLocalCopy;
export const types = _mod10846.types;
export const errorCodes = errorCodes.errorCodes;
export const isErrorWithCode = errorCodes.isErrorWithCode;
export const pickDirectory = _pickDirectory.pickDirectory;
export const pick = _pick.pick;
export const saveDocuments = _saveDocuments.saveDocuments;
export const releaseLongTermAccess = releaseLongTermAccess.releaseLongTermAccess;
export const releaseSecureAccess = releaseLongTermAccess.releaseSecureAccess;
