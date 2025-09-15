import { registerWebModule, NativeModule } from 'expo';

import { ExpoNativeCallsModuleEvents } from './ExpoNativeCalls.types';

class ExpoNativeCallsModule extends NativeModule<ExpoNativeCallsModuleEvents> {
  PI = Math.PI;
  async setValueAsync(value: string): Promise<void> {
    this.emit('onChange', { value });
  }
  hello() {
    return 'Hello world! 👋';
  }
}

export default registerWebModule(ExpoNativeCallsModule, 'ExpoNativeCallsModule');
