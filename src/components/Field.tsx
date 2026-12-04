import { StyleSheet, Text, TextInput, TextInputProps, View } from "react-native";
import { BORDER_WIDTH, COLOURS, FONT_SIZE, MULTILINE_MIN_HEIGHT, RADIUS, SPACING } from "../constants/theme";

// labelled TextInput with an error and hint; any other TextInput props pass straight through
// screen readers get the label, then the error (or the hint if there's no error)
type FieldProps = TextInputProps & {
  label: string;
  error?: string;
  hint?: string;
};

export default function Field({ label, error, hint, ...inputProps }: FieldProps) {
  const hasError = error !== undefined;

  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        // error style goes on the input itself so it's obvious which field is wrong
        style={[styles.input, inputProps.multiline && styles.multiline, hasError && styles.inputError]}
        accessibilityLabel={label}
        accessibilityHint={error ?? hint}
        placeholderTextColor={COLOURS.muted}
        {...inputProps}
      />
      {hasError && <Text style={styles.error}>{error}</Text>}
      {hint !== undefined && <Text style={styles.hint}>{hint}</Text>}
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
  input: {
    borderWidth: BORDER_WIDTH.thin,
    borderColor: COLOURS.border,
    borderRadius: RADIUS,
    backgroundColor: COLOURS.surface,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    fontSize: FONT_SIZE.body,
    color: COLOURS.text,
  },
  multiline: {
    minHeight: MULTILINE_MIN_HEIGHT,
    textAlignVertical: "top",
  },
  inputError: {
    borderColor: COLOURS.error,
    borderWidth: BORDER_WIDTH.thick,
    backgroundColor: COLOURS.errorBackground,
  },
  error: {
    color: COLOURS.error,
    fontSize: FONT_SIZE.small,
    marginTop: SPACING.xs,
  },
  hint: {
    color: COLOURS.muted,
    fontSize: FONT_SIZE.small,
    marginTop: SPACING.xs,
  },
});
