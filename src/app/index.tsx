import { useRouter } from "expo-router";
import { useState } from "react";
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import ApplicationCard from "../components/ApplicationCard";
import FilterBar, { Filter } from "../components/FilterBar";
import Summary from "../components/Summary";
import { BORDER_WIDTH, COLOURS, FONT_SIZE, LINE_HEIGHT, RADIUS, SPACING } from "../constants/theme";
import { useApplications } from "../context/ApplicationsContext";

// home screen: summary, filters and the list
export default function Index() {
  const router = useRouter();
  const { applications, loading } = useApplications();
  const [filter, setFilter] = useState<Filter>("All");

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color={COLOURS.primary} />
      </View>
    );
  }

  const filtered = filter === "All" ? applications : applications.filter((app) => app.status === filter);

  // sort a copy because .sort() mutates, and filtered can be the shared list itself
  // newest date first (YYYY-MM-DD compares fine as text), newest id breaks ties
  const sorted = [...filtered].sort((a, b) => {
    if (a.dateApplied !== b.dateApplied) {
      return a.dateApplied < b.dateApplied ? 1 : -1;
    }
    return Number(b.id) - Number(a.id);
  });

  // different message for "nothing saved yet" vs "nothing in this filter"
  const emptyMessage =
    applications.length === 0
      ? 'No applications yet.\nTap "Add application" below to record your first one.'
      : `No applications with the status "${filter}".\nChoose "All" to see everything.`;

  return (
    <View style={styles.screen}>
      {/* summary and filters go in the header so they scroll with the list */}
      <FlatList
        data={sorted}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ApplicationCard application={item} onPress={() => router.push(`/application/${item.id}`)} />
        )}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListHeaderComponent={
          <View>
            <Summary applications={applications} />
            <FilterBar selected={filter} onSelect={setFilter} />
          </View>
        }
        ListEmptyComponent={<Text style={styles.empty}>{emptyMessage}</Text>}
        contentContainerStyle={styles.list}
      />
      <View style={styles.footer}>
        <Pressable
          style={styles.addButton}
          onPress={() => router.push("/application/new")}
          accessibilityRole="button"
        >
          <Text style={styles.addText}>+ Add application</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLOURS.background,
  },
  centered: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLOURS.background,
  },
  list: {
    padding: SPACING.lg,
  },
  separator: {
    height: SPACING.sm,
  },
  empty: {
    textAlign: "center",
    color: COLOURS.muted,
    fontSize: FONT_SIZE.body,
    lineHeight: LINE_HEIGHT,
    marginTop: SPACING.xl,
  },
  footer: {
    padding: SPACING.lg,
    paddingBottom: SPACING.xl,
    borderTopWidth: BORDER_WIDTH.thin,
    borderTopColor: COLOURS.border,
    backgroundColor: COLOURS.surface,
  },
  addButton: {
    backgroundColor: COLOURS.primary,
    borderRadius: RADIUS,
    paddingVertical: SPACING.md,
    alignItems: "center",
  },
  addText: {
    color: COLOURS.onPrimary,
    fontSize: FONT_SIZE.title,
    fontWeight: "600",
  },
});
