import { Text } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";

export default function ActiveWorkout() {
  return (
    <SafeAreaProvider>
      <Text>ActiveWorkout</Text>
    </SafeAreaProvider>
  );
}
