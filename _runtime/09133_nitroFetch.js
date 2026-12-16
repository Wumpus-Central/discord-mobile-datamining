// _runtime/09133_nitroFetch.js
import _nitroFetch from "09135__nitroFetch.js";
import NitroRequest from "09136_NitroRequest.js";
import normalizeName from "09137_normalizeName.js";
import decodeFormComponent from "09141_decodeFormComponent.js";
import _mod9152 from "metro/09152__.js";
import _prefetch from "09154__prefetch.js";
import _nitroFetchOnWorklet from "09155__nitroFetchOnWorklet.js";
import e from "metro/09134__.js";

export const nitroFetch = _nitroFetch.nitroFetch;
export const prefetch = _prefetch.prefetch;
export const prefetchOnAppStart = _prefetch.prefetchOnAppStart;
export const removeFromAutoPrefetch = _prefetch.removeFromAutoPrefetch;
export const removeAllFromAutoprefetch = _prefetch.removeAllFromAutoprefetch;
export const __readAutoPrefetchQueue = _prefetch.__readAutoPrefetchQueue;
export const nitroFetchOnWorklet = _nitroFetchOnWorklet.nitroFetchOnWorklet;
export const buildNitroRequestPure = _mod9152.buildNitroRequestPure;
export const NitroHeaders = normalizeName.NitroHeaders;
export const NitroResponse = decodeFormComponent.NitroResponse;
export const NitroRequestClass = NitroRequest.NitroRequest;
