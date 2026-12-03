// _runtime/10771_keepLocalCopy.js
import NativeDocumentPicker from "10772_NativeDocumentPicker.js";
import _mod10774 from "metro/10774__.js";
import _mod10775 from "metro/10775__.js";
import errorCodes from "10776_errorCodes.js";
import _pickDirectory from "10777__pickDirectory.js";
import _pick from "10778__pick.js";
import _saveDocuments from "10780__saveDocuments.js";
import releaseLongTermAccess from "10781_releaseLongTermAccess.js";

export const isKnownType = NativeDocumentPicker.isKnownType;
export const keepLocalCopy = _mod10774.keepLocalCopy;
export const types = _mod10775.types;
export const errorCodes = errorCodes.errorCodes;
export const isErrorWithCode = errorCodes.isErrorWithCode;
export const pickDirectory = _pickDirectory.pickDirectory;
export const pick = _pick.pick;
export const saveDocuments = _saveDocuments.saveDocuments;
export const releaseLongTermAccess = releaseLongTermAccess.releaseLongTermAccess;
export const releaseSecureAccess = releaseLongTermAccess.releaseSecureAccess;
