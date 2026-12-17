// === Module 9142: ? ===

// Module 9142
import nitroFetch from "nitroFetch" /* 9143 */;
import NitroRequest from "NitroRequest" /* 9146 */;
import normalizeName from "normalizeName" /* 9147 */;
import decodeFormComponent from "decodeFormComponent" /* 9151 */;
import NetworkInspectorImpl from "NetworkInspectorImpl" /* 9157 */;
import shellEscape from "shellEscape" /* 9158 */;
import hybridObject from "hybridObject" /* 9159 */;
import _mod9166 from "module_9166" /* 9166 */;
import _mod9168 from "module_9168" /* 9168 */;
import _profileFetch from "_profileFetch" /* 9169 */;


export const fetch = nitroFetch.nitroFetch;
export const nitroFetchOnWorklet = nitroFetch.nitroFetchOnWorklet;
export const prefetch = nitroFetch.prefetch;
export const prefetchOnAppStart = nitroFetch.prefetchOnAppStart;
export const removeFromAutoPrefetch = nitroFetch.removeFromAutoPrefetch;
export const removeAllFromAutoprefetch = nitroFetch.removeAllFromAutoprefetch;
export const __readAutoPrefetchQueue = nitroFetch.__readAutoPrefetchQueue;
export const Headers = normalizeName.NitroHeaders;
export const Response = decodeFormComponent.NitroResponse;
export const Request = NitroRequest.NitroRequest;
export const XMLHttpRequest = _mod9166.NitroXMLHttpRequest;
export const NitroFetch = hybridObject.NitroFetch;
export const registerTokenRefresh = _mod9168.registerTokenRefresh;
export const clearTokenRefresh = _mod9168.clearTokenRefresh;
export const callRefreshEndpoint = _mod9168.callRefreshEndpoint;
export const getStoredTokenRefreshConfig = _mod9168.getStoredTokenRefreshConfig;
export const getNestedField = _mod9168.getNestedField;
export const applyTemplate = _mod9168.applyTemplate;
export const NetworkInspector = NetworkInspectorImpl.NetworkInspector;
export const generateCurl = shellEscape.generateCurl;
export const profileFetch = _profileFetch.profileFetch;