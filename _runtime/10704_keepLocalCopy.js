// === Module 10704: keepLocalCopy ===

// Module 10704 (keepLocalCopy)
import NativeDocumentPicker from "NativeDocumentPicker" /* 10705 */;
import _mod10707 from "module_10707" /* 10707 */;
import _mod10708 from "module_10708" /* 10708 */;
import errorCodes from "errorCodes" /* 10709 */;
import _pickDirectory from "_pickDirectory" /* 10710 */;
import _pick from "_pick" /* 10711 */;
import _saveDocuments from "_saveDocuments" /* 10713 */;
import releaseLongTermAccess from "releaseLongTermAccess" /* 10714 */;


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