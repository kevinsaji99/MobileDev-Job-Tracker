import { Pressable, StyleSheet, Text, View } from "react-native";
import { STATUS_COLOURS, STATUS_TINTS } from "../constants/statuses";
import { BORDER_WIDTH, COLOURS, FONT_SIZE, RADIUS, SPACING } from "../constants/theme";
import { Application } from "../schemas/applicationSchema";

type ApplicationCardProps = {
  application: Application;
  onPress: () => void;
};

// one row in the home list
// accessibilityLabel so a screen reader reads the whole card in one go
export default function ApplicationCard({ application, onPress }: ApplicationCardProps) {
  return (
    <Pressable
      // light tint behind the card, strong status colour on the left bar
      style={[
        styles.card,
        {
          backgroundColor: STATUS_TINTS[application.status],
          borderLeftColor: STATUS_COLOURS[application.status],
        },
      ]}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${application.company}, ${application.jobTitle}, ${application.status}, applied ${application.dateApplied}. Tap to edit.`}
    >
      <View style={styles.topRow}>
        <Text style={styles.company} numberOfLines={1}>
          {application.company}
        </Text>
        <View style={[styles.badge, { backgroundColor: STATUS_COLOURS[application.status] }]}>
          <Text style={styles.badgeText}>{application.status}</Text>
        </View>
      </View>
      <Text style={styles.jobTitle} numberOfLines={1}>
        {application.jobTitle}
      </Text>
      <Text style={styles.meta}>
        {application.location} · Applied {application.dateApplied}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLOURS.surface,
    borderRadius: RADIUS,
    padding: SPACING.lg,
    borderWidth: BORDER_WIDTH.thin,
    borderColor: COLOURS.border,
    borderLeftWidth: BORDER_WIDTH.accent,
  },
  topRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: SPACING.sm,
  },
  company: {
    flex: 1,
    fontSize: FONT_SIZE.title,
    fontWeight: "700",
    color: COLOURS.text,
  },
  badge: {
    borderRadius: RADIUS,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
  },
  badgeText: {
    color: COLOURS.onPrimary,
    fontSize: FONT_SIZE.small,
    fontWeight: "600",
  },
  jobTitle: {
    fontSize: FONT_SIZE.body,
    color: COLOURS.text,
    marginTop: SPACING.xs,
  },
  meta: {
    fontSize: FONT_SIZE.small,
    color: COLOURS.muted,
    marginTop: SPACING.xs,
  },
});
