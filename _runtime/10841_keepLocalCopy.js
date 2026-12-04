// _runtime/10841_keepLocalCopy.js
import NativeDocumentPicker from "10842_NativeDocumentPicker.js";
import _mod10844 from "metro/10844__.js";
import _mod10845 from "metro/10845__.js";
import errorCodes from "10846_errorCodes.js";
import _pickDirectory from "10847__pickDirectory.js";
import _pick from "10848__pick.js";
import _saveDocuments from "10850__saveDocuments.js";
import releaseLongTermAccess from "10851_releaseLongTermAccess.js";

export const isKnownType = NativeDocumentPicker.isKnownType;
export const keepLocalCopy = _mod10844.keepLocalCopy;
export const types = _mod10845.types;
export const errorCodes = errorCodes.errorCodes;
export const isErrorWithCode = errorCodes.isErrorWithCode;
export const pickDirectory = _pickDirectory.pickDirectory;
export const pick = _pick.pick;
export const saveDocuments = _saveDocuments.saveDocuments;
export const releaseLongTermAccess = releaseLongTermAccess.releaseLongTermAccess;
export const releaseSecureAccess = releaseLongTermAccess.releaseSecureAccess;
