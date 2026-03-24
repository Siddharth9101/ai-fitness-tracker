import { Text } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";

export default function Workout() {
  return (
    <SafeAreaProvider>
      <Text>Workout</Text>
    </SafeAreaProvider>
  );
}
