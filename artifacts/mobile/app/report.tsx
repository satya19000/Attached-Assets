import * as Haptics from "expo-haptics";
import * as ImagePicker from "expo-image-picker";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Alert,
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

interface AbnormalValue {
  name: string;
  value: string;
  explanation: string;
}

interface ReportResult {
  summary: string;
  abnormalValues: AbnormalValue[];
  recommendation: string;
}

export default function ReportScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { t, language } = useLanguage();

  const [imageUri, setImageUri] = useState<string | null>(null);
  const [imageBase64, setImageBase64] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ReportResult | null>(null);

  const pickImage = async () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== "granted") {
      Alert.alert("", "Please allow access to your photo library.");
      return;
    }
    const pickerResult = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: "images",
      base64: true,
      quality: 0.7,
    });

    if (!pickerResult.canceled && pickerResult.assets[0]) {
      const asset = pickerResult.assets[0];
      setImageUri(asset.uri);
      setImageBase64(asset.base64 ?? null);
      setResult(null);
    }
  };

  const analyzeReport = async () => {
    if (!imageBase64) {
      Alert.alert("", t.noReportError);
      return;
    }
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setLoading(true);
    try {
      const domain = process.env.EXPO_PUBLIC_DOMAIN;
      const baseUrl = domain ? `https://${domain}` : "";
      const response = await fetch(`${baseUrl}/api/report/analyze`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ imageBase64, language }),
      });
      const data = await response.json();
      setResult(data);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    } catch {
      Alert.alert("", t.error);
    } finally {
      setLoading(false);
    }
  };

  const topPad = Platform.OS === "web" ? Math.max(insets.top, 67) : insets.top;

  return (
    <View style={[styles.root, { backgroundColor: C.background }]}>
      <ScrollView
        contentContainerStyle={[
          styles.scroll,
          { paddingTop: topPad + 16, paddingBottom: insets.bottom + 40 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.headerRow}>
          <Pressable onPress={() => router.back()} style={styles.backCircle}>
            <Text style={styles.backArrow}>←</Text>
          </Pressable>
          <Text style={styles.screenTitle}>{t.reportTitle}</Text>
          <View style={{ width: 40 }} />
        </View>

        {/* Subtitle */}
        <Text style={styles.subtitle}>{t.reportSubtitle}</Text>

        {/* Safety banner */}
        <View style={styles.safetyBanner}>
          <Text style={styles.safetyBannerText}>{t.disclaimer}</Text>
        </View>

        {/* Upload area */}
        <Pressable
          style={({ pressed }) => [
            styles.uploadArea,
            imageUri && styles.uploadAreaFilled,
            pressed && styles.uploadAreaPressed,
          ]}
          onPress={pickImage}
        >
          {imageUri ? (
            <View style={styles.uploadedState}>
              <Text style={styles.uploadedIcon}>✅</Text>
              <Text style={styles.uploadedText}>{t.uploadImage}</Text>
              <Text style={styles.uploadedSubText}>Tap to change</Text>
            </View>
          ) : (
            <View style={styles.uploadPlaceholder}>
              <Text style={styles.uploadIcon}>📤</Text>
              <Text style={styles.uploadText}>{t.tapToUpload}</Text>
              <Text style={styles.uploadSubText}>JPG, PNG supported</Text>
            </View>
          )}
        </Pressable>

        {/* Analyze button */}
        <Pressable
          style={({ pressed }) => [
            styles.analyzeBtn,
            !imageUri && styles.analyzeBtnDisabled,
            { opacity: pressed ? 0.85 : 1 },
          ]}
          onPress={analyzeReport}
          disabled={!imageUri || loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.analyzeBtnText}>{t.analyzeReport}</Text>
          )}
        </Pressable>

        {loading && (
          <Text style={styles.analyzingText}>{t.analyzing2}</Text>
        )}

        {/* Results */}
        {result && (
          <View style={styles.resultsContainer}>
            {/* Summary */}
            <View style={styles.sectionCard}>
              <Text style={styles.sectionTitle}>{t.summary}</Text>
              <Text style={styles.summaryText}>{result.summary}</Text>
            </View>

            {/* Abnormal values */}
            {result.abnormalValues && result.abnormalValues.length > 0 ? (
              <View style={styles.sectionCard}>
                <Text style={styles.sectionTitle}>{t.abnormalValues}</Text>
                {result.abnormalValues.map((item, idx) => (
                  <View key={idx} style={styles.abnormalItem}>
                    <View style={styles.abnormalHeader}>
                      <Text style={styles.abnormalIndicator}>⚠️</Text>
                      <Text style={styles.abnormalName}>{item.name}</Text>
                      <View style={styles.abnormalValueBadge}>
                        <Text style={styles.abnormalValueText}>{item.value}</Text>
                      </View>
                    </View>
                    <Text style={styles.abnormalExplanation}>
                      {item.explanation}
                    </Text>
                  </View>
                ))}
              </View>
            ) : (
              <View style={styles.noAbnormalCard}>
                <Text style={styles.noAbnormalIcon}>✅</Text>
                <Text style={styles.noAbnormalText}>{t.noAbnormal}</Text>
              </View>
            )}

            {/* Recommendation */}
            {result.recommendation && (
              <View style={styles.recommendCard}>
                <Text style={styles.recommendIcon}>🩺</Text>
                <Text style={styles.recommendText}>{result.recommendation}</Text>
              </View>
            )}

            <Text style={styles.footerNote}>{t.notADiagnosis}</Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  scroll: { paddingHorizontal: 20 },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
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
  subtitle: {
    fontSize: 14,
    color: C.mutedForeground,
    fontFamily: "Inter_400Regular",
    marginBottom: 16,
    textAlign: "center",
  },
  safetyBanner: {
    backgroundColor: C.warningBg,
    borderWidth: 1,
    borderColor: C.warningBorder,
    borderRadius: colors.radius,
    padding: 12,
    marginBottom: 20,
  },
  safetyBannerText: {
    fontSize: 13,
    color: C.warningText,
    fontFamily: "Inter_600SemiBold",
    textAlign: "center",
  },
  uploadArea: {
    backgroundColor: C.card,
    borderRadius: colors.radius,
    borderWidth: 2,
    borderColor: C.border,
    borderStyle: "dashed",
    padding: 40,
    alignItems: "center",
    marginBottom: 16,
  },
  uploadAreaFilled: {
    borderColor: C.primary,
    borderStyle: "solid",
    backgroundColor: C.secondary,
  },
  uploadAreaPressed: {
    opacity: 0.8,
  },
  uploadPlaceholder: {
    alignItems: "center",
    gap: 10,
  },
  uploadIcon: {
    fontSize: 40,
  },
  uploadText: {
    fontSize: 15,
    color: C.primary,
    fontFamily: "Inter_600SemiBold",
    textAlign: "center",
  },
  uploadSubText: {
    fontSize: 12,
    color: C.mutedForeground,
    fontFamily: "Inter_400Regular",
  },
  uploadedState: {
    alignItems: "center",
    gap: 8,
  },
  uploadedIcon: {
    fontSize: 36,
  },
  uploadedText: {
    fontSize: 15,
    color: C.primary,
    fontFamily: "Inter_600SemiBold",
  },
  uploadedSubText: {
    fontSize: 12,
    color: C.mutedForeground,
    fontFamily: "Inter_400Regular",
  },
  analyzeBtn: {
    backgroundColor: C.primary,
    borderRadius: colors.radius,
    paddingVertical: 18,
    alignItems: "center",
    marginBottom: 12,
    shadowColor: C.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 10,
    elevation: 5,
  },
  analyzeBtnDisabled: {
    backgroundColor: C.mutedForeground,
    shadowOpacity: 0,
    elevation: 0,
  },
  analyzeBtnText: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "700",
    fontFamily: "Inter_700Bold",
  },
  analyzingText: {
    textAlign: "center",
    color: C.mutedForeground,
    fontSize: 13,
    fontFamily: "Inter_400Regular",
    marginBottom: 12,
  },
  resultsContainer: {
    marginTop: 8,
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
    marginBottom: 12,
  },
  summaryText: {
    fontSize: 15,
    color: C.foreground,
    fontFamily: "Inter_400Regular",
    lineHeight: 23,
  },
  abnormalItem: {
    marginBottom: 14,
    paddingBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: C.border,
  },
  abnormalHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 8,
    flexWrap: "wrap",
  },
  abnormalIndicator: {
    fontSize: 16,
  },
  abnormalName: {
    flex: 1,
    fontSize: 15,
    fontWeight: "700",
    color: C.foreground,
    fontFamily: "Inter_700Bold",
  },
  abnormalValueBadge: {
    backgroundColor: C.emergencyLight,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 100,
  },
  abnormalValueText: {
    fontSize: 13,
    color: C.emergency,
    fontFamily: "Inter_600SemiBold",
  },
  abnormalExplanation: {
    fontSize: 14,
    color: C.foreground,
    fontFamily: "Inter_400Regular",
    lineHeight: 21,
  },
  noAbnormalCard: {
    backgroundColor: C.mildLight,
    borderRadius: colors.radius,
    padding: 20,
    alignItems: "center",
    marginBottom: 14,
    borderWidth: 1,
    borderColor: C.mild,
    gap: 8,
  },
  noAbnormalIcon: {
    fontSize: 30,
  },
  noAbnormalText: {
    fontSize: 15,
    color: C.mild,
    fontFamily: "Inter_600SemiBold",
    textAlign: "center",
  },
  recommendCard: {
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
  recommendIcon: {
    fontSize: 22,
    marginTop: 2,
  },
  recommendText: {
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
});
