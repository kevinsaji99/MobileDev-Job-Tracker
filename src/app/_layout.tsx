import { Stack } from "expo-router";
import { COLOURS } from "../constants/theme";
import { ApplicationsProvider } from "../context/ApplicationsContext";

// provider wraps the whole stack so every screen shares the same list
// arrow-only back button and centred titles so iOS and Android headers look the same
export default function RootLayout() {
  return (
    <ApplicationsProvider>
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: COLOURS.surface },
          headerTintColor: COLOURS.text,
          contentStyle: { backgroundColor: COLOURS.background },
          headerBackButtonDisplayMode: "minimal",
          headerTitleAlign: "center",
        }}
      >
        <Stack.Screen name="index" options={{ title: "Job Applications" }} />
        <Stack.Screen name="application/[id]" options={{ title: "Application" }} />
      </Stack>
    </ApplicationsProvider>
  );
}
