// Reexport the native module. On web, it will be resolved to ExpoNativeCallsModule.web.ts
// and on native platforms to ExpoNativeCallsModule.ts
export { default } from './ExpoNativeCallsModule';
export { default as ExpoNativeCallsView } from './ExpoNativeCallsView';
export * from  './ExpoNativeCalls.types';
