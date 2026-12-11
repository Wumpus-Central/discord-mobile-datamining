// _runtime/09039_nitroFetch.js
import _nitroFetch from "09041__nitroFetch.js";
import NitroRequest from "09042_NitroRequest.js";
import normalizeName from "09043_normalizeName.js";
import decodeFormComponent from "09047_decodeFormComponent.js";
import _mod9058 from "metro/09058__.js";
import _prefetch from "09060__prefetch.js";
import _nitroFetchOnWorklet from "09061__nitroFetchOnWorklet.js";
import e from "metro/09040__.js";

export const nitroFetch = _nitroFetch.nitroFetch;
export const prefetch = _prefetch.prefetch;
export const prefetchOnAppStart = _prefetch.prefetchOnAppStart;
export const removeFromAutoPrefetch = _prefetch.removeFromAutoPrefetch;
export const removeAllFromAutoprefetch = _prefetch.removeAllFromAutoprefetch;
export const __readAutoPrefetchQueue = _prefetch.__readAutoPrefetchQueue;
export const nitroFetchOnWorklet = _nitroFetchOnWorklet.nitroFetchOnWorklet;
export const buildNitroRequestPure = _mod9058.buildNitroRequestPure;
export const NitroHeaders = normalizeName.NitroHeaders;
export const NitroResponse = decodeFormComponent.NitroResponse;
export const NitroRequestClass = NitroRequest.NitroRequest;
