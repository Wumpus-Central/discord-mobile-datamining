// _runtime/08987_nitroFetch.js
import _nitroFetch from "08989__nitroFetch.js";
import NitroRequest from "08990_NitroRequest.js";
import normalizeName from "08991_normalizeName.js";
import decodeFormComponent from "08995_decodeFormComponent.js";
import _mod9006 from "metro/09006__.js";
import _prefetch from "09008__prefetch.js";
import _nitroFetchOnWorklet from "09009__nitroFetchOnWorklet.js";
import e from "metro/08988__.js";

export const nitroFetch = _nitroFetch.nitroFetch;
export const prefetch = _prefetch.prefetch;
export const prefetchOnAppStart = _prefetch.prefetchOnAppStart;
export const removeFromAutoPrefetch = _prefetch.removeFromAutoPrefetch;
export const removeAllFromAutoprefetch = _prefetch.removeAllFromAutoprefetch;
export const __readAutoPrefetchQueue = _prefetch.__readAutoPrefetchQueue;
export const nitroFetchOnWorklet = _nitroFetchOnWorklet.nitroFetchOnWorklet;
export const buildNitroRequestPure = _mod9006.buildNitroRequestPure;
export const NitroHeaders = normalizeName.NitroHeaders;
export const NitroResponse = decodeFormComponent.NitroResponse;
export const NitroRequestClass = NitroRequest.NitroRequest;
