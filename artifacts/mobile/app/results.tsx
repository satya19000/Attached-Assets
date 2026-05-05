import * as Haptics from "expo-haptics";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useRef } from "react";
import {
  Animated,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import colors from "@/constants/colors";
import { useLanguage } from "@/context/LanguageContext";

const C = colors.light;

interface Condition {
  name: string;
  description: string;
  disclaimer: string;
}

interface AnalysisResult {
  isEmergency: boolean;
  conditions: Condition[];
  urgency: string;
  nextSteps: string[];
  consultDoctor: string;
}

function UrgencyBadge({ urgency, t }: { urgency: string; t: { mild: string; moderate: string; emergencyUrgency: string } }) {
  const lower = urgency?.toLowerCase() ?? "mild";
  let bg = C.mildLight;
  let text = C.mild;
  let dot = C.mild;
  let label = t.mild;

  if (lower === "moderate") {
    bg = C.moderateLight;
    text = C.moderate;
    dot = C.moderate;
    label = t.moderate;
  } else if (lower === "emergency") {
    bg = C.emergencyLight;
    text = C.emergency;
    dot = C.emergency;
    label = t.emergencyUrgency;
  }

  return (
    <View style={[styles.urgencyBadge, { backgroundColor: bg }]}>
      <View style={[styles.urgencyDot, { backgroundColor: dot }]} />
      <Text style={[styles.urgencyText, { color: text }]}>{label}</Text>
    </View>
  );
}

export default function ResultsScreen() {
  const { data } = useLocalSearchParams<{ data: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { t } = useLanguage();

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(20)).current;

  let result: AnalysisResult | null = null;
  try {
    result = data ? JSON.parse(data) : null;
  } catch {
    result = null;
  }

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 400, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 400, useNativeDriver: true }),
    ]).start();
    if (result?.urgency?.toLowerCase() === "emergency") {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    }
  }, []);

  const topPad = Platform.OS === "web" ? Math.max(insets.top, 67) : insets.top;

  if (!result) {
    return (
      <View style={[styles.root, { paddingTop: topPad }]}>
        <Text style={styles.errorText}>{t.error}</Text>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backBtnText}>{t.back}</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={[styles.root, { backgroundColor: C.background }]}>
      <ScrollView
        contentContainerStyle={[
          styles.scroll,
          { paddingTop: topPad + 16, paddingBottom: insets.bottom + 40 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View
          style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}
        >
          {/* Back + title */}
          <View style={styles.headerRow}>
            <Pressable onPress={() => router.back()} style={styles.backCircle}>
              <Text style={styles.backArrow}>←</Text>
            </Pressable>
            <Text style={styles.screenTitle}>{t.possibleConditions}</Text>
            <View style={{ width: 40 }} />
          </View>

          {/* Safety banner */}
          <View style={styles.safetyBanner}>
            <Text style={styles.safetyBannerText}>{t.disclaimer}</Text>
          </View>

          {/* Urgency */}
          <View style={styles.urgencyRow}>
            <Text style={styles.urgencyLabel}>{t.urgencyLabel}:</Text>
            <UrgencyBadge urgency={result.urgency} t={t} />
          </View>

          {/* Conditions */}
          {result.conditions.map((cond, idx) => (
            <View key={idx} style={styles.condCard}>
              <View style={styles.condHeader}>
                <View style={styles.condNumber}>
                  <Text style={styles.condNumberText}>{idx + 1}</Text>
                </View>
                <Text style={styles.condName}>{cond.name}</Text>
              </View>
              <Text style={styles.condDescription}>{cond.description}</Text>
              <View style={styles.condDisclaimerBox}>
                <Text style={styles.condDisclaimerText}>
                  ⚠️ {cond.disclaimer || t.conditionDisclaimer}
                </Text>
              </View>
            </View>
          ))}

          {/* Next steps */}
          {result.nextSteps && result.nextSteps.length > 0 && (
            <View style={styles.sectionCard}>
              <Text style={styles.sectionTitle}>{t.nextSteps}</Text>
              {result.nextSteps.map((step, idx) => (
                <View key={idx} style={styles.stepRow}>
                  <View style={styles.stepDot} />
                  <Text style={styles.stepText}>{step}</Text>
                </View>
              ))}
            </View>
          )}

          {/* Consult doctor */}
          {result.consultDoctor ? (
            <View style={styles.consultCard}>
              <Text style={styles.consultIcon}>🩺</Text>
              <Text style={styles.consultText}>{result.consultDoctor}</Text>
            </View>
          ) : null}

          {/* Not a diagnosis footer */}
          <Text style={styles.footerNote}>{t.notADiagnosis}</Text>

          <Pressable
            style={({ pressed }) => [
              styles.doneBtn,
              { opacity: pressed ? 0.85 : 1 },
            ]}
            onPress={() => router.back()}
          >
            <Text style={styles.doneBtnText}>{t.back}</Text>
          </Pressable>
        </Animated.View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: C.background,
  },
  scroll: {
    paddingHorizontal: 20,
  },
  errorText: {
    textAlign: "center",
    color: C.mutedForeground,
    fontSize: 16,
    margin: 40,
  },
  backBtn: {
    alignSelf: "center",
    backgroundColor: C.primary,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: colors.radius,
  },
  backBtnText: {
    color: "#fff",
    fontFamily: "Inter_600SemiBold",
    fontSize: 15,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
    justifyContent: "space-between",
  },
  backCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: C.card,
    borderWidth: 1,
    borderColor: C.border,
    justifyContent: "center",
    alignItems: "center",
  },
  backArrow: {
    fontSize: 20,
    color: C.foreground,
  },
  screenTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: C.foreground,
    fontFamily: "Inter_700Bold",
  },
  safetyBanner: {
    backgroundColor: C.warningBg,
    borderWidth: 1,
    borderColor: C.warningBorder,
    borderRadius: colors.radius,
    padding: 14,
    marginBottom: 20,
  },
  safetyBannerText: {
    fontSize: 13,
    color: C.warningText,
    fontFamily: "Inter_600SemiBold",
    textAlign: "center",
  },
  urgencyRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 20,
  },
  urgencyLabel: {
    fontSize: 15,
    color: C.mutedForeground,
    fontFamily: "Inter_500Medium",
  },
  urgencyBadge: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 100,
    gap: 7,
  },
  urgencyDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  urgencyText: {
    fontSize: 14,
    fontWeight: "700",
    fontFamily: "Inter_700Bold",
  },
  condCard: {
    backgroundColor: C.card,
    borderRadius: colors.radius,
    padding: 18,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: C.border,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  condHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 10,
  },
  condNumber: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: C.secondary,
    justifyContent: "center",
    alignItems: "center",
  },
  condNumberText: {
    fontSize: 14,
    fontWeight: "700",
    color: C.primary,
    fontFamily: "Inter_700Bold",
  },
  condName: {
    fontSize: 17,
    fontWeight: "700",
    color: C.foreground,
    fontFamily: "Inter_700Bold",
    flex: 1,
  },
  condDescription: {
    fontSize: 15,
    color: C.foreground,
    fontFamily: "Inter_400Regular",
    lineHeight: 22,
    marginBottom: 12,
  },
  condDisclaimerBox: {
    backgroundColor: C.warningBg,
    borderRadius: 8,
    padding: 10,
    borderWidth: 1,
    borderColor: C.warningBorder,
  },
  condDisclaimerText: {
    fontSize: 12,
    color: C.warningText,
    fontFamily: "Inter_400Regular",
    lineHeight: 18,
  },
  sectionCard: {
    backgroundColor: C.card,
    borderRadius: colors.radius,
    padding: 18,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: C.border,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: C.foreground,
    fontFamily: "Inter_700Bold",
    marginBottom: 14,
  },
  stepRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
    marginBottom: 10,
  },
  stepDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: C.primary,
    marginTop: 7,
  },
  stepText: {
    flex: 1,
    fontSize: 14,
    color: C.foreground,
    fontFamily: "Inter_400Regular",
    lineHeight: 22,
  },
  consultCard: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
    backgroundColor: C.secondary,
    borderRadius: colors.radius,
    padding: 18,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: C.border,
  },
  consultIcon: {
    fontSize: 22,
    marginTop: 2,
  },
  consultText: {
    flex: 1,
    fontSize: 15,
    color: C.primary,
    fontFamily: "Inter_600SemiBold",
    lineHeight: 22,
  },
  footerNote: {
    fontSize: 12,
    color: C.mutedForeground,
    fontFamily: "Inter_400Regular",
    textAlign: "center",
    marginBottom: 20,
    lineHeight: 18,
  },
  doneBtn: {
    backgroundColor: C.primary,
    borderRadius: colors.radius,
    paddingVertical: 16,
    alignItems: "center",
    shadowColor: C.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 5,
  },
  doneBtnText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
    fontFamily: "Inter_700Bold",
  },
});
