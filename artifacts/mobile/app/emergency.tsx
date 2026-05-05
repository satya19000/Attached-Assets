import * as Haptics from "expo-haptics";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useRef } from "react";
import {
  Animated,
  Linking,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import colors from "@/constants/colors";
import { useLanguage } from "@/context/LanguageContext";

const C = colors.light;

export default function EmergencyScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { t } = useLanguage();
  const { message } = useLocalSearchParams<{ message?: string }>();

  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);

    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.06,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  const handleCallEmergency = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    if (Platform.OS !== "web") {
      Linking.openURL("tel:112");
    }
  };

  const topPad = Platform.OS === "web" ? Math.max(insets.top, 67) : insets.top;
  const bottomPad =
    Platform.OS === "web"
      ? Math.max(insets.bottom, 34)
      : insets.bottom;

  return (
    <View
      style={[
        styles.root,
        {
          paddingTop: topPad,
          paddingBottom: bottomPad,
        },
      ]}
    >
      {/* Back button */}
      <Pressable
        onPress={() => router.back()}
        style={[styles.backBtn, { top: topPad + 10 }]}
      >
        <Text style={styles.backBtnText}>←</Text>
      </Pressable>

      {/* Content */}
      <View style={styles.content}>
        {/* Pulsing icon */}
        <Animated.View
          style={[
            styles.warningCircle,
            { transform: [{ scale: pulseAnim }] },
          ]}
        >
          <Text style={styles.warningIcon}>🚨</Text>
        </Animated.View>

        <Text style={styles.title}>{t.emergencyTitle}</Text>

        <Text style={styles.message}>
          {message || t.emergencyMessage}
        </Text>

        <View style={styles.divider} />

        {/* Primary action */}
        <Pressable
          style={({ pressed }) => [
            styles.hospitalBtn,
            { opacity: pressed ? 0.9 : 1 },
          ]}
          onPress={handleCallEmergency}
        >
          <Text style={styles.hospitalBtnIcon}>📞</Text>
          <Text style={styles.hospitalBtnText}>{t.callEmergency}</Text>
        </Pressable>

        {/* Secondary action */}
        <Pressable
          style={({ pressed }) => [
            styles.hospitalOutlineBtn,
            { opacity: pressed ? 0.8 : 1 },
          ]}
          onPress={() => router.back()}
        >
          <Text style={styles.hospitalOutlineBtnText}>🏥 {t.goToHospital}</Text>
        </Pressable>
      </View>

      {/* Footer note */}
      <Text style={styles.footerNote}>{t.emergencyNote}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: "#FF3B30",
    paddingHorizontal: 24,
    justifyContent: "center",
  },
  backBtn: {
    position: "absolute",
    left: 20,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.25)",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 10,
  },
  backBtnText: {
    fontSize: 20,
    color: "#fff",
    fontWeight: "700",
  },
  content: {
    alignItems: "center",
    gap: 0,
  },
  warningCircle: {
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: "rgba(255,255,255,0.2)",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 24,
    borderWidth: 3,
    borderColor: "rgba(255,255,255,0.4)",
  },
  warningIcon: {
    fontSize: 52,
  },
  title: {
    fontSize: 32,
    fontWeight: "800",
    color: "#fff",
    fontFamily: "Inter_700Bold",
    marginBottom: 20,
    textAlign: "center",
  },
  message: {
    fontSize: 18,
    color: "rgba(255,255,255,0.92)",
    fontFamily: "Inter_500Medium",
    textAlign: "center",
    lineHeight: 28,
    marginBottom: 32,
  },
  divider: {
    width: "100%",
    height: 1,
    backgroundColor: "rgba(255,255,255,0.25)",
    marginBottom: 32,
  },
  hospitalBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: "#fff",
    paddingVertical: 18,
    paddingHorizontal: 32,
    borderRadius: colors.radius,
    width: "100%",
    justifyContent: "center",
    marginBottom: 14,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 6,
  },
  hospitalBtnIcon: {
    fontSize: 22,
  },
  hospitalBtnText: {
    fontSize: 18,
    fontWeight: "800",
    color: "#FF3B30",
    fontFamily: "Inter_700Bold",
  },
  hospitalOutlineBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: colors.radius,
    width: "100%",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: "rgba(255,255,255,0.6)",
  },
  hospitalOutlineBtnText: {
    fontSize: 17,
    fontWeight: "700",
    color: "#fff",
    fontFamily: "Inter_700Bold",
  },
  footerNote: {
    fontSize: 13,
    color: "rgba(255,255,255,0.7)",
    fontFamily: "Inter_400Regular",
    textAlign: "center",
    marginTop: 24,
    lineHeight: 20,
  },
});
