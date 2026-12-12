// _runtime/11018_keepLocalCopy.js
import NativeDocumentPicker from "11019_NativeDocumentPicker.js";
import _mod11021 from "metro/11021__.js";
import _mod11022 from "metro/11022__.js";
import errorCodes from "11023_errorCodes.js";
import _pickDirectory from "11024__pickDirectory.js";
import _pick from "11025__pick.js";
import _saveDocuments from "11027__saveDocuments.js";
import releaseLongTermAccess from "11028_releaseLongTermAccess.js";

export const isKnownType = NativeDocumentPicker.isKnownType;
export const keepLocalCopy = _mod11021.keepLocalCopy;
export const types = _mod11022.types;
export const errorCodes = errorCodes.errorCodes;
export const isErrorWithCode = errorCodes.isErrorWithCode;
export const pickDirectory = _pickDirectory.pickDirectory;
export const pick = _pick.pick;
export const saveDocuments = _saveDocuments.saveDocuments;
export const releaseLongTermAccess = releaseLongTermAccess.releaseLongTermAccess;
export const releaseSecureAccess = releaseLongTermAccess.releaseSecureAccess;
