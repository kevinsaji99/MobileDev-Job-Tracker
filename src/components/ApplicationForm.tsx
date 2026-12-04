import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text } from "react-native";
import { BORDER_WIDTH, COLOURS, DISABLED_OPACITY, FONT_SIZE, RADIUS, SPACING } from "../constants/theme";
import { applicationSchema, ApplicationValues } from "../schemas/applicationSchema";
import Field from "./Field";
import StatusPicker from "./StatusPicker";

type ApplicationFormProps = {
  initialValues: ApplicationValues;
  onSave: (values: ApplicationValues) => Promise<void>;
  // only passed when editing, so Delete doesn't show on a new application
  onDelete?: () => void;
};

// own component so useForm only mounts once the data is ready (it reads defaultValues once)
// onTouched: errors wait until you leave a field, then update live
export default function ApplicationForm({ initialValues, onSave, onDelete }: ApplicationFormProps) {
  const {
    control,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<ApplicationValues>({
    resolver: zodResolver(applicationSchema),
    mode: "onTouched",
    defaultValues: initialValues,
  });

  // watch() re-renders on change so the status-only fields can show and hide
  const status = watch("status");
  const interviewDate = watch("interviewDate");
  const offerAmount = watch("offerAmount");

  // stay visible while filled in, even after the status changes, so rule 4 and 6 errors
  // have somewhere to show. Otherwise Save would just fail with nothing on screen
  const showInterviewDate = status === "Interview" || interviewDate !== "";
  const showOfferAmount = status === "Offer" || offerAmount !== "";

  return (
    // keeps the field you're typing in above the keyboard
    <KeyboardAvoidingView style={styles.screen} behavior={Platform.OS === "ios" ? "padding" : "height"}>
      <ScrollView contentContainerStyle={styles.body} keyboardShouldPersistTaps="handled">
        <Controller
          control={control}
          name="company"
          render={({ field: { value, onChange, onBlur } }) => (
            <Field
              label="Company"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              error={errors.company?.message}
              placeholder="Shopify"
              maxLength={80}
            />
          )}
        />
        <Controller
          control={control}
          name="jobTitle"
          render={({ field: { value, onChange, onBlur } }) => (
            <Field
              label="Job title"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              error={errors.jobTitle?.message}
              placeholder="Junior Mobile Developer"
              maxLength={80}
            />
          )}
        />
        <Controller
          control={control}
          name="location"
          render={({ field: { value, onChange, onBlur } }) => (
            <Field
              label="Location"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              error={errors.location?.message}
              hint='A city, or "Remote"'
              placeholder="Calgary"
              maxLength={80}
            />
          )}
        />
        <Controller
          control={control}
          name="dateApplied"
          render={({ field: { value, onChange, onBlur } }) => (
            <Field
              label="Date applied"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              error={errors.dateApplied?.message}
              hint="YYYY-MM-DD"
              placeholder="2026-11-28"
              autoCapitalize="none"
              autoCorrect={false}
              maxLength={10}
            />
          )}
        />
        <Controller
          control={control}
          name="status"
          render={({ field: { value, onChange } }) => (
            <StatusPicker value={value} onChange={onChange} error={errors.status?.message} />
          )}
        />
        {showInterviewDate && (
          <Controller
            control={control}
            name="interviewDate"
            render={({ field: { value, onChange, onBlur } }) => (
              <Field
                label="Interview date"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                error={errors.interviewDate?.message}
                hint="YYYY-MM-DD, on or after the date applied"
                placeholder="2026-12-10"
                autoCapitalize="none"
                autoCorrect={false}
                maxLength={10}
              />
            )}
          />
        )}
        {showOfferAmount && (
          <Controller
            control={control}
            name="offerAmount"
            render={({ field: { value, onChange, onBlur } }) => (
              <Field
                label="Offer amount ($ per year)"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                error={errors.offerAmount?.message}
                hint="Whole dollars, e.g. 65000"
                placeholder="65000"
                keyboardType="number-pad"
                maxLength={9}
              />
            )}
          />
        )}
        <Controller
          control={control}
          name="salaryMin"
          render={({ field: { value, onChange, onBlur } }) => (
            <Field
              label="Minimum salary ($ per year)"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              error={errors.salaryMin?.message}
              hint="Optional. Whole dollars"
              placeholder="55000"
              keyboardType="number-pad"
              maxLength={9}
            />
          )}
        />
        <Controller
          control={control}
          name="salaryMax"
          render={({ field: { value, onChange, onBlur } }) => (
            <Field
              label="Maximum salary ($ per year)"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              error={errors.salaryMax?.message}
              hint="Optional. Whole dollars"
              placeholder="70000"
              keyboardType="number-pad"
              maxLength={9}
            />
          )}
        />
        <Controller
          control={control}
          name="contactEmail"
          render={({ field: { value, onChange, onBlur } }) => (
            <Field
              label="Contact email"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              error={errors.contactEmail?.message}
              hint="Optional"
              placeholder="recruiter@company.com"
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
            />
          )}
        />
        <Controller
          control={control}
          name="notes"
          render={({ field: { value, onChange, onBlur } }) => (
            <Field
              label="Notes"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              error={errors.notes?.message}
              hint={`Optional. ${value.length}/500`}
              placeholder="Who you spoke to, next steps..."
              multiline
            />
          )}
        />

        {/* save stays pressable while invalid so pressing it shows every error at once;
            handleSubmit still won't call onSave until everything passes */}
        <Pressable
          style={[styles.button, isSubmitting && styles.buttonOff]}
          disabled={isSubmitting}
          // wrapped in an arrow because RN's press event type doesn't match the one handleSubmit expects
          onPress={() => handleSubmit(onSave)()}
          accessibilityRole="button"
        >
          <Text style={styles.buttonText}>{isSubmitting ? "Saving..." : "Save application"}</Text>
        </Pressable>

        {onDelete !== undefined && (
          <Pressable style={styles.deleteButton} onPress={onDelete} accessibilityRole="button">
            <Text style={styles.deleteText}>Delete application</Text>
          </Pressable>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLOURS.background,
  },
  body: {
    padding: SPACING.lg,
    paddingBottom: SPACING.xl * 2,
  },
  button: {
    backgroundColor: COLOURS.primary,
    borderRadius: RADIUS,
    paddingVertical: SPACING.md,
    alignItems: "center",
    marginTop: SPACING.sm,
  },
  buttonOff: {
    opacity: DISABLED_OPACITY,
  },
  buttonText: {
    color: COLOURS.onPrimary,
    fontSize: FONT_SIZE.title,
    fontWeight: "600",
  },
  deleteButton: {
    borderWidth: BORDER_WIDTH.thin,
    borderColor: COLOURS.error,
    borderRadius: RADIUS,
    paddingVertical: SPACING.md,
    alignItems: "center",
    // big gap from Save so Delete is hard to hit by accident
    marginTop: SPACING.xl * 2,
  },
  deleteText: {
    color: COLOURS.error,
    fontSize: FONT_SIZE.title,
    fontWeight: "600",
  },
});
