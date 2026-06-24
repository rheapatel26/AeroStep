import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { useTheme } from '../constants/ThemeContext';
import { FONTS } from '../constants/theme';
import { PlaneTrailSVG } from '../components/svg/illustrations';
import { BreathingGlow, SlideUp, PopIn } from '../components/animations';

const { width } = Dimensions.get('window');

export default function OnboardingScreen() {
  const { theme: T } = useTheme();

  const handleEnter = () => router.replace('/(tabs)');

  return (
    <View style={[styles.root, { backgroundColor: T.bg0 }]}>
      {/* Radial glow behind logo */}
      <BreathingGlow duration={5000}>
        <View style={[styles.glowOrb, { backgroundColor: T.goldGlow }]} />
      </BreathingGlow>

      <SafeAreaView style={styles.safe}>

        {/* ── Logo + tagline ── */}
        <PopIn delay={0} style={styles.heroArea}>
          <Text style={[styles.wordmark, { color: T.text, fontFamily: FONTS.display }]}>
            AeroStep
          </Text>
          <Text style={[styles.tagline, { color: T.gold }]}>
            Walk. Earn. Ascend.
          </Text>
        </PopIn>

        {/* ── Plane illustration ── */}
        <PopIn delay={180} style={styles.planeWrap}>
          <PlaneTrailSVG size={width * 0.82} stroke={T.gold} />
        </PopIn>

        {/* ── Marketing copy ── */}
        <PopIn delay={300} style={styles.copyWrap}>
          <Text style={[styles.copy, { color: T.textSub }]}>
            Exclusive rewards for those who move through airports differently.
          </Text>
        </PopIn>

        {/* ── Bottom sheet ── */}
        <SlideUp delay={500}>
          <View style={[styles.sheet, { backgroundColor: T.bg1, borderColor: T.border }]}>

            {/* Google — solid off-white pill */}
            <TouchableOpacity
              style={[styles.btnPrimary, { backgroundColor: T.text }]}
              onPress={handleEnter}
              activeOpacity={0.88}
            >
              <View style={styles.googleBadge}>
                <Text style={styles.googleG}>G</Text>
              </View>
              <Text style={[styles.btnPrimaryLabel, { color: T.bg0 }]}>
                Continue with Google
              </Text>
            </TouchableOpacity>

            {/* Apple — ghost outline */}
            <TouchableOpacity
              style={[styles.btnGhost, { borderColor: T.borderMd }]}
              onPress={handleEnter}
              activeOpacity={0.88}
            >
              <Text style={styles.appleLogo}></Text>
              <Text style={[styles.btnGhostLabel, { color: T.text }]}>
                Continue with Apple
              </Text>
            </TouchableOpacity>

            <Text style={[styles.legal, { color: T.textDim }]}>
              By continuing you agree to our{' '}
              <Text style={{ color: T.gold }}>Terms</Text>
              {' & '}
              <Text style={{ color: T.gold }}>Privacy Policy</Text>
            </Text>
          </View>
        </SlideUp>

      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  safe: { flex: 1, alignItems: 'center' },

  glowOrb: {
    position:     'absolute',
    width:        320,
    height:       320,
    borderRadius: 160,
    alignSelf:    'center',
    top:          '18%',
  },

  heroArea: {
    alignItems: 'center',
    marginTop:   52,
  },
  wordmark: {
    fontSize:      46,
    letterSpacing: -1.8,
    color:         '#F5F5F4',
    lineHeight:    52,
  },
  tagline: {
    fontFamily:    FONTS.caption,
    fontStyle:     'italic',
    fontSize:      14,
    letterSpacing: 1.2,
    marginTop:     8,
    opacity:       0.85,
  },

  planeWrap: {
    marginTop: 36,
    alignItems: 'center',
  },

  copyWrap: {
    paddingHorizontal: 44,
    marginTop:         24,
  },
  copy: {
    fontFamily:    FONTS.caption,
    fontSize:      14,
    textAlign:     'center',
    lineHeight:    22,
    letterSpacing: 0.1,
  },

  // Frosted bottom sheet
  sheet: {
    width:          width,
    marginTop:      'auto',
    borderTopWidth: 1,
    borderTopLeftRadius:  28,
    borderTopRightRadius: 28,
    paddingHorizontal: 24,
    paddingTop:        28,
    paddingBottom:     Platform.OS === 'ios' ? 16 : 28,
    gap:               12,
  },

  // Solid pill — primary
  btnPrimary: {
    flexDirection:   'row',
    alignItems:      'center',
    justifyContent:  'center',
    gap:             14,
    borderRadius:    50,
    paddingVertical: 17,
  },
  googleBadge: {
    width:           24,
    height:          24,
    borderRadius:    6,
    backgroundColor: '#4285F4',
    alignItems:      'center',
    justifyContent:  'center',
  },
  googleG: {
    fontSize:      12,
    fontFamily:    FONTS.display,
    color:         '#FFF',
  },
  btnPrimaryLabel: {
    fontFamily:    FONTS.heading,
    fontSize:      16,
    letterSpacing: -0.2,
  },

  // Ghost pill — secondary
  btnGhost: {
    flexDirection:   'row',
    alignItems:      'center',
    justifyContent:  'center',
    gap:             14,
    borderRadius:    50,
    paddingVertical: 17,
    borderWidth:     1,
  },
  appleLogo: {
    fontSize:   18,
    lineHeight: 22,
    color:      '#F5F5F4',
  },
  btnGhostLabel: {
    fontFamily:    FONTS.heading,
    fontSize:      16,
    letterSpacing: -0.2,
  },

  legal: {
    fontFamily:    FONTS.caption,
    fontSize:      12,
    textAlign:     'center',
    lineHeight:    18,
    marginTop:     4,
  },
});
