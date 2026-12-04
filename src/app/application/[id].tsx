import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { ActivityIndicator, Alert, Pressable, StyleSheet, Text, View } from "react-native";
import ApplicationForm from "../../components/ApplicationForm";
import { COLOURS, FONT_SIZE, RADIUS, SPACING } from "../../constants/theme";
import { useApplications } from "../../context/ApplicationsContext";
import { ApplicationValues, EMPTY_VALUES } from "../../schemas/applicationSchema";

// one route for both: /application/new adds, /application/<id> edits
export default function ApplicationScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { loading, addApplication, updateApplication, removeApplication, getApplication } =
    useApplications();

  const isNew = id === "new";
  const title = isNew ? "New application" : "Edit application";

  // wait for the saved list first, since useForm only reads defaultValues once
  if (loading) {
    return (
      <View style={styles.centered}>
        <Stack.Screen options={{ title }} />
        <ActivityIndicator size="large" color={COLOURS.primary} />
      </View>
    );
  }

  const application = isNew ? undefined : getApplication(id);

  // bad or deleted id: show a message instead of crashing
  if (!isNew && application === undefined) {
    return (
      <View style={styles.centered}>
        <Stack.Screen options={{ title: "Not found" }} />
        <Text style={styles.message}>This application couldn&apos;t be found. It may have been deleted.</Text>
        <Pressable style={styles.button} onPress={() => router.back()} accessibilityRole="button">
          <Text style={styles.buttonText}>Go back</Text>
        </Pressable>
      </View>
    );
  }

  // empty for a new one, otherwise the saved values minus the id
  // (_savedId is unused, it's just there to pull id out of the rest)
  let initialValues: ApplicationValues = EMPTY_VALUES;
  if (application !== undefined) {
    const { id: _savedId, ...savedValues } = application;
    initialValues = savedValues;
  }

  // only runs once every rule passes. If saving fails, stay on the form so nothing typed is lost
  async function handleSave(values: ApplicationValues) {
    try {
      if (isNew) {
        await addApplication(values);
      } else {
        await updateApplication(id, values);
      }
      router.back();
    } catch {
      Alert.alert("Couldn't save", "Please try again.");
    }
  }

  // confirm first since deleting can't be undone
  // go back straight away; the list updates once the delete is saved
  function handleDelete() {
    Alert.alert("Delete application?", "This cannot be undone.", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          router.back();
          try {
            await removeApplication(id);
          } catch {
            Alert.alert("Couldn't delete", "Please try again.");
          }
        },
      },
    ]);
  }

  return (
    <>
      <Stack.Screen options={{ title }} />
      <ApplicationForm
        initialValues={initialValues}
        onSave={handleSave}
        onDelete={isNew ? undefined : handleDelete}
      />
    </>
  );
}

const styles = StyleSheet.create({
  centered: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: SPACING.xl,
    backgroundColor: COLOURS.background,
  },
  message: {
    fontSize: FONT_SIZE.body,
    color: COLOURS.text,
    textAlign: "center",
    marginBottom: SPACING.lg,
  },
  button: {
    backgroundColor: COLOURS.primary,
    borderRadius: RADIUS,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.xl,
  },
  buttonText: {
    color: COLOURS.onPrimary,
    fontSize: FONT_SIZE.title,
    fontWeight: "600",
  },
});
