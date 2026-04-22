import * as React from "react";
import { Platform, PlatformColor, StyleSheet, View, Text } from "react-native";
import Animated, { useAnimatedStyle } from "react-native-reanimated";

/**
 * On Android, this is typically NOT a string — inspect with console.log.
 * You may see: { resource_paths: ['@android:color/system_on_surface_variant_light'] }
 * (Same class of value as when a design-system theme uses dynamic / platform colors.)
 */
const ANDROID_PLATFORM_COLOR = PlatformColor(
  "@android:color/holo_blue_dark",
  "@android:color/system_on_surface_variant_dark",
);

function CaseDirectAnimatedText() {
  if (Platform.OS !== "android") {
    return <Text>Run on Android</Text>;
  }

  // Crashes: Reanimated tries to treat `color` as a color string/number, gets an object
  return (
    <View style={styles.container}>
      <Animated.Text style={[styles.text, { color: ANDROID_PLATFORM_COLOR }]}>
        Repro: direct Animated.Text + PlatformColor
      </Animated.Text>
    </View>
  );
}

function CaseUseAnimatedStyle() {
  const animatedStyle = useAnimatedStyle(
    () => ({
      color: ANDROID_PLATFORM_COLOR,
    }),
    [],
  );

  if (Platform.OS !== "android") {
    return <Text>Run on Android</Text>;
  }

  return (
    <View style={styles.container}>
      <Animated.Text style={[styles.text, animatedStyle]}>
        Repro: useAnimatedStyle + PlatformColor
      </Animated.Text>
    </View>
  );
}

export default function App() {
  if (__DEV__) {
    // Proof for the issue thread
    if (Platform.OS === "android") {
      // eslint-disable-next-line no-console
      console.log("ANDROID_PLATFORM_COLOR", ANDROID_PLATFORM_COLOR);
    }
  }

  // Swap these to show both code paths
  //   return <CaseUseAnimatedStyle />;
  return <CaseDirectAnimatedText />;
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 24 },
  text: { fontSize: 16 },
});
