import { requireNativeView } from 'expo';
import * as React from 'react';

import { ExpoNativeCallsViewProps } from './ExpoNativeCalls.types';

const NativeView: React.ComponentType<ExpoNativeCallsViewProps> =
  requireNativeView('ExpoNativeCalls');

export default function ExpoNativeCallsView(props: ExpoNativeCallsViewProps) {
  return <NativeView {...props} />;
}
