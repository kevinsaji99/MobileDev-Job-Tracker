import { Pressable, StyleSheet, Text, View } from "react-native";
import { Status, STATUSES, STATUS_COLOURS } from "../constants/statuses";
import { BORDER_WIDTH, COLOURS, FONT_SIZE, RADIUS, SPACING } from "../constants/theme";

type StatusPickerProps = {
  value: Status;
  onChange: (status: Status) => void;
  error?: string;
};

// one button per status, all driven by a single Controller
// accessibilityState lets screen readers say which one is selected
export default function StatusPicker({ value, onChange, error }: StatusPickerProps) {
  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>Status</Text>
      <View style={styles.row}>
        {STATUSES.map((s) => {
          const selected = value === s;
          return (
            <Pressable
              key={s}
              onPress={() => onChange(s)}
              style={[
                styles.option,
                { borderColor: STATUS_COLOURS[s] },
                selected && { backgroundColor: STATUS_COLOURS[s] },
              ]}
              accessibilityRole="button"
              accessibilityState={{ selected }}
              accessibilityLabel={`Status ${s}`}
            >
              <Text style={[styles.optionText, { color: STATUS_COLOURS[s] }, selected && styles.selectedText]}>
                {s}
              </Text>
            </Pressable>
          );
        })}
      </View>
      {error !== undefined && <Text style={styles.error}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: SPACING.lg,
  },
  label: {
    fontSize: FONT_SIZE.body,
    fontWeight: "600",
    color: COLOURS.text,
    marginBottom: SPACING.xs,
  },
  row: {
    flexDirection: "row",
    gap: SPACING.sm,
  },
  option: {
    flex: 1,
    borderWidth: BORDER_WIDTH.thin,
    borderRadius: RADIUS,
    paddingVertical: SPACING.sm,
    alignItems: "center",
    backgroundColor: COLOURS.surface,
  },
  optionText: {
    fontSize: FONT_SIZE.small,
    fontWeight: "600",
  },
  selectedText: {
    color: COLOURS.onPrimary,
  },
  error: {
    color: COLOURS.error,
    fontSize: FONT_SIZE.small,
    marginTop: SPACING.xs,
  },
});
