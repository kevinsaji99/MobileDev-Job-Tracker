import { Pressable, StyleSheet, Text, View } from "react-native";
import { Status, STATUSES, STATUS_COLOURS } from "../constants/statuses";
import { BORDER_WIDTH, COLOURS, FONT_SIZE, RADIUS, SPACING } from "../constants/theme";

// "All" plus the four statuses
export type Filter = "All" | Status;
const FILTERS: Filter[] = ["All", ...STATUSES];

type FilterBarProps = {
  selected: Filter;
  onSelect: (filter: Filter) => void;
};

// the selected filter lives in the home screen's state, not here
// hitSlop makes the small chips easier to tap
export default function FilterBar({ selected, onSelect }: FilterBarProps) {
  return (
    <View style={styles.row}>
      {FILTERS.map((f) => {
        const isSelected = selected === f;
        // "All" has no status colour, so it uses the main dark one
        const colour = f === "All" ? COLOURS.primary : STATUS_COLOURS[f];
        return (
          <Pressable
            key={f}
            onPress={() => onSelect(f)}
            style={[styles.chip, { borderColor: colour }, isSelected && { backgroundColor: colour }]}
            hitSlop={SPACING.xs}
            accessibilityRole="button"
            accessibilityState={{ selected: isSelected }}
            accessibilityLabel={`Show ${f}`}
          >
            {/* adjustsFontSizeToFit so "Interview" shrinks a little instead of wrapping */}
            <Text
              style={[styles.chipText, { color: colour }, isSelected && styles.selectedText]}
              numberOfLines={1}
              adjustsFontSizeToFit
            >
              {f}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    gap: SPACING.xs,
    marginBottom: SPACING.md,
  },
  // flex: 1 so the five chips share the row evenly, like the summary cells
  chip: {
    flex: 1,
    alignItems: "center",
    borderWidth: BORDER_WIDTH.thin,
    borderRadius: RADIUS,
    paddingHorizontal: SPACING.xs,
    paddingVertical: SPACING.sm,
    backgroundColor: COLOURS.surface,
  },
  chipText: {
    fontSize: FONT_SIZE.small,
    fontWeight: "600",
  },
  selectedText: {
    color: COLOURS.onPrimary,
  },
});
