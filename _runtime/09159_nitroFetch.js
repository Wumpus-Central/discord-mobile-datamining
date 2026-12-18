// _runtime/09159_nitroFetch.js
import _nitroFetch from "09161__nitroFetch.js";
import NitroRequest from "09162_NitroRequest.js";
import normalizeName from "09163_normalizeName.js";
import decodeFormComponent from "09167_decodeFormComponent.js";
import _mod9178 from "metro/09178__.js";
import _prefetch from "09180__prefetch.js";
import _nitroFetchOnWorklet from "09181__nitroFetchOnWorklet.js";
import e from "metro/09160__.js";

export const nitroFetch = _nitroFetch.nitroFetch;
export const prefetch = _prefetch.prefetch;
export const prefetchOnAppStart = _prefetch.prefetchOnAppStart;
export const removeFromAutoPrefetch = _prefetch.removeFromAutoPrefetch;
export const removeAllFromAutoprefetch = _prefetch.removeAllFromAutoprefetch;
export const __readAutoPrefetchQueue = _prefetch.__readAutoPrefetchQueue;
export const nitroFetchOnWorklet = _nitroFetchOnWorklet.nitroFetchOnWorklet;
export const buildNitroRequestPure = _mod9178.buildNitroRequestPure;
export const NitroHeaders = normalizeName.NitroHeaders;
export const NitroResponse = decodeFormComponent.NitroResponse;
export const NitroRequestClass = NitroRequest.NitroRequest;
