// discord_app/modules/jank_stats/native/JankSessionManager.android.tsx
import LoggerDefault from "../../debug/Logger.tsx";
import scienceBatches from "../../../../discord_common/js/packages/analytics-utils/scienceBatches.tsx";
import clientLaunchId from "../../../../discord_common/js/packages/analytics-utils/clientLaunchId.tsx";
import isJankScreenReportingEnabled from "isJankScreenReportingEnabled.tsx";
import NativeJankSessionModuleDefault from "../../../../discord_common/js/packages/rtn-codegen/js/NativeJankSessionModule.tsx";
import getJankSurfaceName from "getJankSurfaceName.tsx";
import JankNavigationReporterDefault from "JankNavigationReporter.native.tsx";
import attachJankPanelReportersDefault from "attachJankPanelReporters.native.tsx";
import AnalyticsTrackingStore from "../../../stores/AnalyticsTrackingStore.tsx";
import AutomaticLifecycleManager from "../../../lib/AutomaticLifecycleManager.tsx";

require = fn;
const Constants = fn(1071);
({ AnalyticEvents: closure_4, AppStates: hasOwnProperty } = Constants);
let closure_6 = new LoggerDefault("JankSessionManager");
class JankSessionManager extends tmp4 {
  constructor() {
    applyArgumentsResult = HermesBuiltin.applyArguments(new.target, new.target);
    closure_0 = applyArgumentsResult;
    applyArgumentsResult._isDelivering = false;
    applyArgumentsResult._hasConnected = false;
    applyArgumentsResult.actions = {
      APP_STATE_UPDATE(arg0) {
        applyArgumentsResult.handleAppStateUpdate(arg0);
      },
      CONNECTION_OPEN_SUPPLEMENTAL() {
        applyArgumentsResult._hasConnected = true;
        const result = applyArgumentsResult.deliverPendingSessions();
      },
    };
    return applyArgumentsResult;
  }
}
const prototype = JankSessionManager.prototype;
prototype["_initialize"] = function _initialize() {
  NativeJankSessionModuleDefault.hydrateLaunchId(clientLaunchId.clientLaunchId);
  const result = this.attachScreenReporters();
};
prototype["handleAppStateUpdate"] = function handleAppStateUpdate(state) {
  const self = this;
  if (tmp) {
    const result = self.deliverPendingSessions();
  }
};
prototype["attachScreenReporters"] = function attachScreenReporters() {
  if (obj.isJankScreenReportingEnabled()) {
    JankNavigationReporterDefault.attach();
    const result = getJankSurfaceName.attachJankActionSheetReporter();
    attachJankPanelReportersDefault();
    const tmpResult = getJankSurfaceName;
  }
  obj = isJankScreenReportingEnabled;
};
prototype["deliverPendingSessions"] = function deliverPendingSessions() {
  const self = this;
  if (!this._isDelivering) {
    tmp._isDelivering = true;
    const pendingReports = self(18755).getPendingReports();
    let obj = self(18755);
    const nextPromise = pendingReports.then((result) => {
      if (0 !== result.length) {
        return scienceBatches.submitScienceEventGroups(
          result,
          (screens) => {
            closure_0 = screens;
            obj = { type: constants.ANDROID_JANK_SESSION, properties: null };
            let merged = Object.assign(closure_0(9955).getDeviceMetadata());
            ({
              schemaVersion: obj2.schema_version,
              sessionId: obj2.jank_session_id,
              appVersionCode: obj2.captured_app_version_code,
              releaseChannel: obj2.captured_release_channel,
              sessionStartMs: obj2.session_start_ms,
              totalFrameCount: obj2.total_frame_count,
              jankFrameCount: obj2.jank_frame_count,
              totalFrameTimeMs: obj2.total_frame_time_ms,
              jankFrameTimeMs: obj2.jank_frame_time_ms,
              screensOverCap: obj2.screens_over_cap,
            } = screens);
            obj.properties = {};
            items = [obj];
            screens = screens.screens;
            if (screens == null) {
              screens = [];
            }
            HermesBuiltin.arraySpread(
              screens.map((item) => {
                obj = { type: constants.ANDROID_JANK_SCREEN, properties: null };
                const merged = Object.assign(closure_2_0(9955).getDeviceMetadata());
                ({
                  schemaVersion: obj2.schema_version,
                  sessionId: obj2.jank_session_id,
                  appVersionCode: obj2.captured_app_version_code,
                  sessionStartMs: obj2.session_start_ms,
                } = closure_0);
                ({
                  screen: obj2.screen,
                  transitionFrameCount: obj2.transition_frame_count,
                  transitionJankFrameCount: obj2.transition_jank_frame_count,
                  transitionJankFrameTimeMs: obj2.transition_jank_frame_time_ms,
                  transitionTotalFrameTimeMs: obj2.transition_total_frame_time_ms,
                  transitionTimeoutCount: obj2.transition_timeout_count,
                  steadyFrameCount: obj2.steady_frame_count,
                  steadyJankFrameCount: obj2.steady_jank_frame_count,
                  steadyJankFrameTimeMs: obj2.steady_jank_frame_time_ms,
                  steadyTotalFrameTimeMs: obj2.steady_total_frame_time_ms,
                } = item);
                obj.properties = {};
                return obj;
              }),
              1,
            );
            return closure_3.submitEventsImmediately(items, undefined, { requireSingleRequest: true });
          },
          (sessionId) => {
            items = [sessionId.sessionId];
            return obj.ackReports(items);
          },
        );
      }
    });
    pendingReports
      .then((result) => {
        if (0 !== result.length) {
          return scienceBatches.submitScienceEventGroups(
            result,
            (screens) => {
              closure_0 = screens;
              obj = { type: constants.ANDROID_JANK_SESSION, properties: null };
              let merged = Object.assign(closure_0(9955).getDeviceMetadata());
              ({
                schemaVersion: obj2.schema_version,
                sessionId: obj2.jank_session_id,
                appVersionCode: obj2.captured_app_version_code,
                releaseChannel: obj2.captured_release_channel,
                sessionStartMs: obj2.session_start_ms,
                totalFrameCount: obj2.total_frame_count,
                jankFrameCount: obj2.jank_frame_count,
                totalFrameTimeMs: obj2.total_frame_time_ms,
                jankFrameTimeMs: obj2.jank_frame_time_ms,
                screensOverCap: obj2.screens_over_cap,
              } = screens);
              obj.properties = {};
              items = [obj];
              screens = screens.screens;
              if (screens == null) {
                screens = [];
              }
              HermesBuiltin.arraySpread(
                screens.map((item) => {
                  obj = { type: constants.ANDROID_JANK_SCREEN, properties: null };
                  const merged = Object.assign(closure_2_0(9955).getDeviceMetadata());
                  ({
                    schemaVersion: obj2.schema_version,
                    sessionId: obj2.jank_session_id,
                    appVersionCode: obj2.captured_app_version_code,
                    sessionStartMs: obj2.session_start_ms,
                  } = closure_0);
                  ({
                    screen: obj2.screen,
                    transitionFrameCount: obj2.transition_frame_count,
                    transitionJankFrameCount: obj2.transition_jank_frame_count,
                    transitionJankFrameTimeMs: obj2.transition_jank_frame_time_ms,
                    transitionTotalFrameTimeMs: obj2.transition_total_frame_time_ms,
                    transitionTimeoutCount: obj2.transition_timeout_count,
                    steadyFrameCount: obj2.steady_frame_count,
                    steadyJankFrameCount: obj2.steady_jank_frame_count,
                    steadyJankFrameTimeMs: obj2.steady_jank_frame_time_ms,
                    steadyTotalFrameTimeMs: obj2.steady_total_frame_time_ms,
                  } = item);
                  obj.properties = {};
                  return obj;
                }),
                1,
              );
              return closure_3.submitEventsImmediately(items, undefined, { requireSingleRequest: true });
            },
            (sessionId) => {
              items = [sessionId.sessionId];
              return obj.ackReports(items);
            },
          );
        }
      })
      .catch((error) => {
        logger.error("Failed to deliver pending jank sessions", error);
      })
      .finally(() => {
        self._isDelivering = false;
      });
    const catchPromise = pendingReports
      .then((result) => {
        if (0 !== result.length) {
          return scienceBatches.submitScienceEventGroups(
            result,
            (screens) => {
              closure_0 = screens;
              obj = { type: constants.ANDROID_JANK_SESSION, properties: null };
              let merged = Object.assign(closure_0(9955).getDeviceMetadata());
              ({
                schemaVersion: obj2.schema_version,
                sessionId: obj2.jank_session_id,
                appVersionCode: obj2.captured_app_version_code,
                releaseChannel: obj2.captured_release_channel,
                sessionStartMs: obj2.session_start_ms,
                totalFrameCount: obj2.total_frame_count,
                jankFrameCount: obj2.jank_frame_count,
                totalFrameTimeMs: obj2.total_frame_time_ms,
                jankFrameTimeMs: obj2.jank_frame_time_ms,
                screensOverCap: obj2.screens_over_cap,
              } = screens);
              obj.properties = {};
              items = [obj];
              screens = screens.screens;
              if (screens == null) {
                screens = [];
              }
              HermesBuiltin.arraySpread(
                screens.map((item) => {
                  obj = { type: constants.ANDROID_JANK_SCREEN, properties: null };
                  const merged = Object.assign(closure_2_0(9955).getDeviceMetadata());
                  ({
                    schemaVersion: obj2.schema_version,
                    sessionId: obj2.jank_session_id,
                    appVersionCode: obj2.captured_app_version_code,
                    sessionStartMs: obj2.session_start_ms,
                  } = closure_0);
                  ({
                    screen: obj2.screen,
                    transitionFrameCount: obj2.transition_frame_count,
                    transitionJankFrameCount: obj2.transition_jank_frame_count,
                    transitionJankFrameTimeMs: obj2.transition_jank_frame_time_ms,
                    transitionTotalFrameTimeMs: obj2.transition_total_frame_time_ms,
                    transitionTimeoutCount: obj2.transition_timeout_count,
                    steadyFrameCount: obj2.steady_frame_count,
                    steadyJankFrameCount: obj2.steady_jank_frame_count,
                    steadyJankFrameTimeMs: obj2.steady_jank_frame_time_ms,
                    steadyTotalFrameTimeMs: obj2.steady_total_frame_time_ms,
                  } = item);
                  obj.properties = {};
                  return obj;
                }),
                1,
              );
              return closure_3.submitEventsImmediately(items, undefined, { requireSingleRequest: true });
            },
            (sessionId) => {
              items = [sessionId.sessionId];
              return obj.ackReports(items);
            },
          );
        }
      })
      .catch((error) => {
        logger.error("Failed to deliver pending jank sessions", error);
      });
  }
};
const jankSessionManager = new JankSessionManager();
const size = fn(2);
let result = size.fileFinishedImporting("modules/jank_stats/native/JankSessionManager.android.tsx");

export default jankSessionManager;
