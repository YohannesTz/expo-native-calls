import { NativeModule, requireNativeModule } from 'expo';

import { ExpoNativeCallsModuleEvents } from './ExpoNativeCalls.types';

declare class ExpoNativeCallsModule extends NativeModule<ExpoNativeCallsModuleEvents> {
  PI: number;
  hello(): string;
  setValueAsync(value: string): Promise<void>;
}

// This call loads the native module object from the JSI.
export default requireNativeModule<ExpoNativeCallsModule>('ExpoNativeCalls');
