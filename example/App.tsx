import { ScrollView, Text, View } from 'react-native';
import ExpoNativeCalls from "expo-native-calls";
import React, { useEffect, useState } from "react";
import { SafeAreaProvider } from 'react-native-safe-area-context';

export default function App() {
  const [level, setLevel] = useState<number | null>(null);
  const [info, setInfo] = useState<{
    brand: string;
    model: string;
    os: string;
    version: string;
  } | null>(null);

  useEffect(() => {
    (async () => {
      const battery = await ExpoNativeCalls.getBatteryLevelAsync();
      const device = await ExpoNativeCalls.getDeviceInfoAsync();
      setLevel(battery);
      setInfo(device);
    })();
  }, []);

  return (
    <SafeAreaProvider>
      <ScrollView style={styles.container}>
        <Text style={styles.header}>ExpoNativeCalls Demo</Text>

        <View style={styles.group}>
          <Text style={styles.groupHeader}>Battery Level</Text>
          <Text>
            This value comes directly from your device's native side:
          </Text>
          <Text style={{ fontWeight: 'bold', fontSize: 18 }}>
            {level !== null ? `${level}%` : "Loading..."}
          </Text>
        </View>

        <View style={styles.group}>
          <Text style={styles.groupHeader}>Device Info</Text>
          <Text>
            This information is retrieved from your device's native system APIs:
          </Text>
          {info ? (
            <Text style={{ fontWeight: 'bold', fontSize: 16 }}>
              {`${info.brand} ${info.model} (${info.os} ${info.version})`}
            </Text>
          ) : (
            <Text>Loading...</Text>
          )}
        </View>

      </ScrollView>
    </SafeAreaProvider>
  );
}

const styles = {
  header: {
    fontSize: 30,
    margin: 20,
    textAlign: 'center' as const,
  },
  groupHeader: {
    fontSize: 20,
    marginBottom: 10,
  },
  group: {
    margin: 20,
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 20,
  },
  container: {
    flex: 1,
    backgroundColor: '#eee',
  },
};
