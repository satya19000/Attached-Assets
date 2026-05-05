import * as Haptics from "expo-haptics";
import { useRouter } from "expo-router";
import React, { useRef } from "react";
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
import { LANGUAGES, Language } from "@/constants/translations";
import { useLanguage } from "@/context/LanguageContext";

const C = colors.light;

export default function LanguageScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { setLanguage } = useLanguage();

  const scaleAnims = useRef(
    LANGUAGES.map(() => new Animated.Value(1))
  ).current;

  const handleSelect = async (lang: Language, index: number) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    Animated.sequence([
      Animated.timing(scaleAnims[index], {
        toValue: 0.95,
        duration: 80,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnims[index], {
        toValue: 1,
        duration: 80,
        useNativeDriver: true,
      }),
    ]).start();
    await setLanguage(lang);
    router.replace("/(tabs)");
  };

  const topPad =
    Platform.OS === "web" ? Math.max(insets.top, 67) : insets.top;

  return (
    <View style={[styles.root, { backgroundColor: C.background }]}>
      <ScrollView
        contentContainerStyle={[
          styles.scroll,
          { paddingTop: topPad + 40, paddingBottom: insets.bottom + 40 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero */}
        <View style={styles.hero}>
          <View style={styles.logoCircle}>
            <Text style={styles.logoText}>✚</Text>
          </View>
          <Text style={styles.title}>AI Doctor</Text>
          <Text style={styles.subtitle}>
            Select Language / भाषा चुनें / భాష ఎంచుకోండి
          </Text>
        </View>

        {/* Language grid */}
        <View style={styles.grid}>
          {LANGUAGES.map((lang, idx) => (
            <Animated.View
              key={lang.code}
              style={[
                styles.langCardWrapper,
                { transform: [{ scale: scaleAnims[idx] }] },
              ]}
            >
              <Pressable
                style={({ pressed }) => [
                  styles.langCard,
                  pressed && styles.langCardPressed,
                ]}
                onPress={() => handleSelect(lang.code, idx)}
              >
                <Text style={styles.nativeLabel}>{lang.nativeLabel}</Text>
                <Text style={styles.langLabel}>{lang.label}</Text>
              </Pressable>
            </Animated.View>
          ))}
        </View>

        {/* Safety note */}
        <View style={styles.safetyNote}>
          <Text style={styles.safetyNoteText}>
            ⚠️ For guidance only — not a substitute for professional medical advice
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  scroll: {
    paddingHorizontal: 24,
  },
  hero: {
    alignItems: "center",
    marginBottom: 40,
  },
  logoCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: C.primary,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
    shadowColor: C.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 14,
    elevation: 8,
  },
  logoText: {
    fontSize: 40,
    color: "#fff",
    fontWeight: "bold",
  },
  title: {
    fontSize: 34,
    fontWeight: "800",
    color: C.foreground,
    fontFamily: "Inter_700Bold",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 13,
    color: C.mutedForeground,
    fontFamily: "Inter_400Regular",
    textAlign: "center",
    lineHeight: 20,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    justifyContent: "space-between",
    marginBottom: 32,
  },
  langCardWrapper: {
    width: "47%",
  },
  langCard: {
    backgroundColor: C.card,
    borderRadius: colors.radius,
    paddingVertical: 22,
    paddingHorizontal: 16,
    alignItems: "center",
    borderWidth: 1.5,
    borderColor: C.border,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  langCardPressed: {
    backgroundColor: C.secondary,
    borderColor: C.primary,
  },
  nativeLabel: {
    fontSize: 22,
    fontWeight: "700",
    color: C.primary,
    fontFamily: "Inter_700Bold",
    marginBottom: 6,
  },
  langLabel: {
    fontSize: 13,
    color: C.mutedForeground,
    fontFamily: "Inter_400Regular",
  },
  safetyNote: {
    backgroundColor: C.warningBg,
    borderRadius: colors.radius,
    padding: 16,
    borderWidth: 1,
    borderColor: C.warningBorder,
  },
  safetyNoteText: {
    fontSize: 13,
    color: C.warningText,
    fontFamily: "Inter_400Regular",
    textAlign: "center",
    lineHeight: 20,
  },
});
