import { NativeModule, requireNativeModule } from 'expo';

export type ExpoNativeCallsModuleEvents = {};

declare class ExpoNativeCallsModule extends NativeModule<ExpoNativeCallsModuleEvents> {
  getBatteryLevelAsync(): Promise<number>;
  getDeviceInfoAsync(): Promise<{ brand:string; model: string; os: string; version: string }>;
}


export default requireNativeModule<ExpoNativeCallsModule>('ExpoNativeCalls');
