import React, { useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  ScrollView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { P, FONTS, SHADOW } from '../constants/theme';
import { AirplaneSVG, FootprintSVG, CoinSVG } from '../components/svg/illustrations';
import {
  AnimatedAirplane,
  AnimatedCoin,
  FootstepPulse,
  PressableScale,
  PopInView,
} from '../components/animations';

const { width } = Dimensions.get('window');

const SLIDES = [
  {
    title: 'Walk. Earn. Fly.',
    subtitle: 'Every step through the airport earns you exclusive perks and rewards.',
  },
  {
    title: 'Redeem at 50+ Outlets',
    subtitle: 'Lounges, duty-free, dining — your steps unlock a world of privileges.',
  },
  {
    title: 'Climb the Leaderboard',
    subtitle: 'Compete with fellow travellers and claim bonus rewards every week.',
  },
];

export default function OnboardingScreen() {
  const scrollRef = useRef<ScrollView>(null);
  const [currentSlide, setCurrentSlide] = React.useState(0);

  const handleScroll = (e: any) => {
    const idx = Math.round(e.nativeEvent.contentOffset.x / width);
    setCurrentSlide(idx);
  };

  const handleContinue = () => {
    if (currentSlide < SLIDES.length - 1) {
      scrollRef.current?.scrollTo({ x: (currentSlide + 1) * width, animated: true });
    } else {
      router.replace('/(tabs)');
    }
  };

  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.safe}>

        {/* ── Logo ── */}
        <PopInView delay={0}>
          <View style={styles.logoRow}>
            <View style={styles.logoIcon}>
              {/* Minimal plane symbol */}
              <Text style={styles.logoPlane}>—</Text>
            </View>
            <Text style={styles.logoText}>AeroStep</Text>
          </View>
        </PopInView>

        {/* ── Airplane illustration ── */}
        <View style={styles.planeContainer}>
          <AnimatedAirplane>
            <View style={{ transform: [{ rotate: '-8deg' }] }}>
              <AirplaneSVG size={Math.min(width * 0.68, 240)} />
            </View>
          </AnimatedAirplane>
        </View>

        {/* ── Slides ── */}
        <ScrollView
          ref={scrollRef}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onScroll={handleScroll}
          scrollEventThrottle={16}
          style={{ flexShrink: 0 }}
        >
          {SLIDES.map((slide, i) => (
            <View key={i} style={[styles.slide, { width }]}>
              <Text style={styles.slideTitle}>{slide.title}</Text>
              <Text style={styles.slideSubtitle}>{slide.subtitle}</Text>
            </View>
          ))}
        </ScrollView>

        {/* ── Footprint trail ── */}
        <View style={styles.trailRow}>
          {[false, true, false, true, false].map((flip, i) => (
            <FootstepPulse key={i} delay={i * 200}>
              <View style={{ marginTop: i % 2 === 0 ? 0 : -4 }}>
                <FootprintSVG size={13} flip={flip} />
              </View>
            </FootstepPulse>
          ))}
          {[0, 1, 2].map((i) => (
            <AnimatedCoin key={i} delay={i * 300}>
              <View style={{ marginHorizontal: 3 }}>
                <CoinSVG size={17 - i * 2} />
              </View>
            </AnimatedCoin>
          ))}
        </View>

        {/* ── Pagination dots ── */}
        <View style={styles.dotsRow}>
          {SLIDES.map((_, i) => (
            <View
              key={i}
              style={[
                styles.dot,
                {
                  width:           i === currentSlide ? 24 : 6,
                  backgroundColor: i === currentSlide ? P.text : P.border,
                },
              ]}
            />
          ))}
        </View>

        {/* ── Auth buttons ── */}
        <View style={styles.buttonsContainer}>
          {/* Google */}
          <PressableScale onPress={handleContinue} style={{ marginBottom: 10 }}>
            <View style={styles.googleBtn}>
              <View style={styles.googleIconBox}>
                <Text style={styles.googleG}>G</Text>
              </View>
              <Text style={styles.googleLabel}>Continue with Google</Text>
            </View>
          </PressableScale>

          {/* Apple */}
          <PressableScale onPress={handleContinue} style={{ marginBottom: 14 }}>
            <View style={styles.appleBtn}>
              {/* Apple logo as text */}
              <Text style={styles.appleIcon}></Text>
              <Text style={styles.appleLabel}>Continue with Apple</Text>
            </View>
          </PressableScale>

          <TouchableOpacity onPress={() => router.replace('/(tabs)')} style={styles.skipBtn}>
            <Text style={styles.skipText}>Skip for now</Text>
          </TouchableOpacity>
        </View>

      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: P.bg },
  safe:      { flex: 1 },

  logoRow: {
    flexDirection:  'row',
    alignItems:     'center',
    justifyContent: 'center',
    gap: 10,
    marginTop: 16,
  },
  logoIcon: {
    width:           36,
    height:          36,
    borderRadius:    10,
    backgroundColor: P.text,
    alignItems:      'center',
    justifyContent:  'center',
  },
  logoPlane: {
    color:      P.bg,
    fontSize:   18,
    fontFamily: FONTS.display,
  },
  logoText: {
    fontFamily:    FONTS.display,
    fontSize:      28,
    color:         P.text,
    letterSpacing: -0.4,
  },

  planeContainer: {
    alignItems: 'center',
    marginTop:  24,
    zIndex:     1,
  },

  slide: {
    alignItems:       'center',
    paddingHorizontal: 36,
    paddingTop:        16,
  },
  slideTitle: {
    fontFamily:    FONTS.display,
    fontSize:      28,
    color:         P.text,
    textAlign:     'center',
    lineHeight:    36,
    letterSpacing: -0.4,
  },
  slideSubtitle: {
    fontFamily: FONTS.caption,
    fontSize:   15,
    color:      P.textMuted,
    textAlign:  'center',
    marginTop:  10,
    lineHeight: 22,
    maxWidth:   280,
  },

  trailRow: {
    flexDirection:  'row',
    justifyContent: 'center',
    alignItems:     'flex-end',
    gap: 5,
    marginTop: 18,
    paddingBottom: 4,
  },

  dotsRow: {
    flexDirection:  'row',
    justifyContent: 'center',
    gap:            6,
    marginTop:      16,
  },
  dot: {
    height:       5,
    borderRadius: 3,
  },

  buttonsContainer: {
    paddingHorizontal: 24,
    marginTop:         20,
    paddingBottom:     Platform.OS === 'ios' ? 8 : 16,
  },

  // Google button — white with grey border
  googleBtn: {
    flexDirection:  'row',
    alignItems:     'center',
    justifyContent: 'center',
    gap:            12,
    backgroundColor: P.bg,
    borderRadius:    14,
    paddingVertical: 15,
    borderWidth:     1,
    borderColor:     P.borderMed,
    ...SHADOW.sm,
  },
  googleIconBox: {
    width:           26,
    height:          26,
    borderRadius:    6,
    backgroundColor: '#4285F4',
    alignItems:      'center',
    justifyContent:  'center',
  },
  googleG: {
    fontSize:   13,
    fontFamily: FONTS.display,
    color:      '#FFFFFF',
  },
  googleLabel: {
    fontFamily:    FONTS.heading,
    fontSize:      16,
    color:         P.text,
    letterSpacing: -0.1,
  },

  // Apple button — solid black
  appleBtn: {
    flexDirection:   'row',
    alignItems:      'center',
    justifyContent:  'center',
    gap:             12,
    backgroundColor: P.text,
    borderRadius:    14,
    paddingVertical: 15,
  },
  appleIcon: {
    fontSize:  17,
    color:     P.bg,
    fontFamily: FONTS.caption,
  },
  appleLabel: {
    fontFamily:    FONTS.heading,
    fontSize:      16,
    color:         P.bg,
    letterSpacing: -0.1,
  },

  skipBtn: { alignItems: 'center', marginTop: 4 },
  skipText: {
    fontFamily:    FONTS.caption,
    fontSize:      14,
    color:         P.textMuted,
    letterSpacing: 0.1,
  },
});
