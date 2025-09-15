import * as React from 'react';

import { ExpoNativeCallsViewProps } from './ExpoNativeCalls.types';

export default function ExpoNativeCallsView(props: ExpoNativeCallsViewProps) {
  return (
    <div>
      <iframe
        style={{ flex: 1 }}
        src={props.url}
        onLoad={() => props.onLoad({ nativeEvent: { url: props.url } })}
      />
    </div>
  );
}
