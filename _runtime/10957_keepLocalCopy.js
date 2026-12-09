// _runtime/10957_keepLocalCopy.js
import NativeDocumentPicker from "10958_NativeDocumentPicker.js";
import _mod10960 from "metro/10960__.js";
import _mod10961 from "metro/10961__.js";
import errorCodes from "10962_errorCodes.js";
import _pickDirectory from "10963__pickDirectory.js";
import _pick from "10964__pick.js";
import _saveDocuments from "10966__saveDocuments.js";
import releaseLongTermAccess from "10967_releaseLongTermAccess.js";

export const isKnownType = NativeDocumentPicker.isKnownType;
export const keepLocalCopy = _mod10960.keepLocalCopy;
export const types = _mod10961.types;
export const errorCodes = errorCodes.errorCodes;
export const isErrorWithCode = errorCodes.isErrorWithCode;
export const pickDirectory = _pickDirectory.pickDirectory;
export const pick = _pick.pick;
export const saveDocuments = _saveDocuments.saveDocuments;
export const releaseLongTermAccess = releaseLongTermAccess.releaseLongTermAccess;
export const releaseSecureAccess = releaseLongTermAccess.releaseSecureAccess;
