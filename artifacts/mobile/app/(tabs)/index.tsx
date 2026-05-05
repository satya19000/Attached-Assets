import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Haptics from "expo-haptics";
import { useRouter } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Animated,
  Linking,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useLanguage } from "@/context/LanguageContext";
import colors from "@/constants/colors";

const C = colors.light;
const LANGUAGE_KEY = "ai_doctor_language";

export default function HomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { t, language } = useLanguage();
  const [symptoms, setSymptoms] = useState("");
  const [loading, setLoading] = useState(false);
  const [checkingLang, setCheckingLang] = useState(true);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    AsyncStorage.getItem(LANGUAGE_KEY).then((val) => {
      if (!val) {
        router.replace("/language");
      } else {
        setCheckingLang(false);
        Animated.parallel([
          Animated.timing(fadeAnim, {
            toValue: 1,
            duration: 500,
            useNativeDriver: true,
          }),
          Animated.timing(slideAnim, {
            toValue: 0,
            duration: 500,
            useNativeDriver: true,
          }),
        ]).start();
      }
    });
  }, []);

  const handleCheck = async () => {
    if (!symptoms.trim()) {
      Alert.alert("", t.noSymptomsError);
      return;
    }
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setLoading(true);
    try {
      const domain = process.env.EXPO_PUBLIC_DOMAIN;
      const baseUrl = domain ? `https://${domain}` : "";
      const response = await fetch(`${baseUrl}/api/symptoms/analyze`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ symptoms, language }),
      });
      const data = await response.json();

      if (data.isEmergency) {
        router.push({
          pathname: "/emergency",
          params: { message: data.emergencyMessage },
        });
        return;
      }

      router.push({
        pathname: "/results",
        params: { data: JSON.stringify(data) },
      });
    } catch {
      Alert.alert("", t.error);
    } finally {
      setLoading(false);
    }
  };

  const handleEmergency = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    router.push("/emergency");
  };

  const handleReport = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.push("/report");
  };

  const handleChangeLanguage = () => {
    router.push("/language");
  };

  if (checkingLang) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" color={C.primary} />
      </View>
    );
  }

  const topPad =
    Platform.OS === "web" ? Math.max(insets.top, 67) : insets.top;

  return (
    <View style={[styles.root, { backgroundColor: C.background }]}>
      <ScrollView
        contentContainerStyle={[
          styles.scroll,
          { paddingTop: topPad + 20, paddingBottom: insets.bottom + 100 },
        ]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <Animated.View
          style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}
        >
          {/* Header */}
          <View style={styles.header}>
            <View style={styles.logoCircle}>
              <Text style={styles.logoText}>✚</Text>
            </View>
            <View style={styles.headerText}>
              <Text style={styles.appName}>{t.appName}</Text>
              <Text style={styles.appTagline}>{t.appTagline}</Text>
            </View>
            <Pressable onPress={handleChangeLanguage} style={styles.langBtn}>
              <Text style={styles.langBtnText}>🌐</Text>
            </Pressable>
          </View>

          {/* Disclaimer banner */}
          <View style={styles.disclaimerBanner}>
            <Text style={styles.disclaimerText}>{t.disclaimer}</Text>
          </View>

          {/* Symptom input */}
          <View style={styles.card}>
            <TextInput
              style={styles.input}
              placeholder={t.symptomsPlaceholder}
              placeholderTextColor={C.mutedForeground}
              value={symptoms}
              onChangeText={setSymptoms}
              multiline
              numberOfLines={5}
              textAlignVertical="top"
            />
          </View>

          {/* Check button */}
          <Pressable
            style={({ pressed }) => [
              styles.primaryBtn,
              { opacity: pressed ? 0.85 : 1 },
            ]}
            onPress={handleCheck}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.primaryBtnText}>{t.checkNow}</Text>
            )}
          </Pressable>

          {/* Analyzing text */}
          {loading && (
            <Text style={styles.analyzingText}>{t.analyzing}</Text>
          )}

          {/* Secondary actions */}
          <View style={styles.secondaryActions}>
            <Pressable
              style={({ pressed }) => [
                styles.secondaryBtn,
                { opacity: pressed ? 0.8 : 1 },
              ]}
              onPress={handleReport}
            >
              <Text style={styles.secondaryBtnIcon}>📄</Text>
              <Text style={styles.secondaryBtnText}>{t.uploadReport}</Text>
            </Pressable>
          </View>

          {/* Emergency button */}
          <Pressable
            style={({ pressed }) => [
              styles.emergencyBtn,
              { opacity: pressed ? 0.9 : 1 },
            ]}
            onPress={handleEmergency}
          >
            <Text style={styles.emergencyBtnText}>🚨 {t.emergency}</Text>
          </Pressable>
        </Animated.View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  loaderContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: C.background,
  },
  scroll: {
    paddingHorizontal: 20,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
    gap: 14,
  },
  logoCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: C.primary,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: C.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  logoText: {
    fontSize: 26,
    color: "#fff",
    fontWeight: "bold",
  },
  headerText: {
    flex: 1,
  },
  appName: {
    fontSize: 24,
    fontWeight: "700",
    color: C.foreground,
    fontFamily: "Inter_700Bold",
  },
  appTagline: {
    fontSize: 13,
    color: C.mutedForeground,
    fontFamily: "Inter_400Regular",
    marginTop: 2,
  },
  langBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: C.card,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: C.border,
  },
  langBtnText: {
    fontSize: 20,
  },
  disclaimerBanner: {
    backgroundColor: C.warningBg,
    borderWidth: 1,
    borderColor: C.warningBorder,
    borderRadius: colors.radius,
    padding: 14,
    marginBottom: 20,
  },
  disclaimerText: {
    fontSize: 14,
    color: C.warningText,
    fontFamily: "Inter_600SemiBold",
    textAlign: "center",
  },
  card: {
    backgroundColor: C.card,
    borderRadius: colors.radius,
    borderWidth: 1,
    borderColor: C.border,
    marginBottom: 16,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  input: {
    padding: 16,
    fontSize: 16,
    color: C.foreground,
    fontFamily: "Inter_400Regular",
    minHeight: 140,
    lineHeight: 24,
  },
  primaryBtn: {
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
  primaryBtnText: {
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
  secondaryActions: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 20,
  },
  secondaryBtn: {
    flex: 1,
    backgroundColor: C.card,
    borderRadius: colors.radius,
    paddingVertical: 16,
    alignItems: "center",
    borderWidth: 1,
    borderColor: C.border,
    flexDirection: "row",
    justifyContent: "center",
    gap: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  secondaryBtnIcon: {
    fontSize: 18,
  },
  secondaryBtnText: {
    fontSize: 15,
    color: C.primary,
    fontFamily: "Inter_600SemiBold",
  },
  emergencyBtn: {
    backgroundColor: C.emergency,
    borderRadius: colors.radius,
    paddingVertical: 18,
    alignItems: "center",
    shadowColor: C.emergency,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 6,
  },
  emergencyBtnText: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "700",
    fontFamily: "Inter_700Bold",
    letterSpacing: 0.3,
  },
});
