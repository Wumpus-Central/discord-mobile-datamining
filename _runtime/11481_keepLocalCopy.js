// _runtime/11481_keepLocalCopy.js
import NativeDocumentPicker from "11482_NativeDocumentPicker.js";
import _mod11484 from "metro/11484__.js";
import _mod11485 from "metro/11485__.js";
import errorCodes from "11486_errorCodes.js";
import _pickDirectory from "11487__pickDirectory.js";
import _pick from "11488__pick.js";
import _saveDocuments from "11490__saveDocuments.js";
import releaseLongTermAccess from "11491_releaseLongTermAccess.js";

export const isKnownType = NativeDocumentPicker.isKnownType;
export const keepLocalCopy = _mod11484.keepLocalCopy;
export const types = _mod11485.types;
export const errorCodes = errorCodes.errorCodes;
export const isErrorWithCode = errorCodes.isErrorWithCode;
export const pickDirectory = _pickDirectory.pickDirectory;
export const pick = _pick.pick;
export const saveDocuments = _saveDocuments.saveDocuments;
export const releaseLongTermAccess = releaseLongTermAccess.releaseLongTermAccess;
export const releaseSecureAccess = releaseLongTermAccess.releaseSecureAccess;
