import { StyleSheet, Text, View } from "react-native";
import { STATUSES, STATUS_COLOURS } from "../constants/statuses";
import { BORDER_WIDTH, COLOURS, FONT_SIZE, RADIUS, SPACING } from "../constants/theme";
import { Application } from "../schemas/applicationSchema";

type SummaryProps = {
  applications: Application[];
};

// always counts the whole list, not just the filtered view
export default function Summary({ applications }: SummaryProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.total}>
        All applications: {applications.length}
      </Text>
      <View style={styles.row}>
        {STATUSES.map((s) => {
          const count = applications.filter((app) => app.status === s).length;
          return (
            <View key={s} style={styles.cell} accessibilityLabel={`${s}: ${count}`}>
              <Text style={[styles.count, { color: STATUS_COLOURS[s] }]}>{count}</Text>
              <Text style={styles.label}>{s}</Text>
            </View>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLOURS.surface,
    borderRadius: RADIUS,
    borderWidth: BORDER_WIDTH.thin,
    borderColor: COLOURS.border,
    padding: SPACING.lg,
    marginBottom: SPACING.md,
  },
  total: {
    fontSize: FONT_SIZE.title,
    fontWeight: "700",
    color: COLOURS.text,
    marginBottom: SPACING.sm,
  },
  row: {
    flexDirection: "row",
  },
  cell: {
    flex: 1,
    alignItems: "center",
  },
  count: {
    fontSize: FONT_SIZE.heading,
    fontWeight: "700",
  },
  label: {
    fontSize: FONT_SIZE.small,
    color: COLOURS.muted,
  },
});
