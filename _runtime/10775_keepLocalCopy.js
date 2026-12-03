// _runtime/10775_keepLocalCopy.js
import NativeDocumentPicker from "10776_NativeDocumentPicker.js";
import _mod10778 from "metro/10778__.js";
import _mod10779 from "metro/10779__.js";
import errorCodes from "10780_errorCodes.js";
import _pickDirectory from "10781__pickDirectory.js";
import _pick from "10782__pick.js";
import _saveDocuments from "10784__saveDocuments.js";
import releaseLongTermAccess from "10785_releaseLongTermAccess.js";

export const isKnownType = NativeDocumentPicker.isKnownType;
export const keepLocalCopy = _mod10778.keepLocalCopy;
export const types = _mod10779.types;
export const errorCodes = errorCodes.errorCodes;
export const isErrorWithCode = errorCodes.isErrorWithCode;
export const pickDirectory = _pickDirectory.pickDirectory;
export const pick = _pick.pick;
export const saveDocuments = _saveDocuments.saveDocuments;
export const releaseLongTermAccess = releaseLongTermAccess.releaseLongTermAccess;
export const releaseSecureAccess = releaseLongTermAccess.releaseSecureAccess;
