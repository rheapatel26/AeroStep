import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { router } from 'expo-router';
import { useTheme } from '../constants/ThemeContext';
import { FONTS } from '../constants/theme';
import { BreathingGlow, PopIn } from '../components/animations';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  Easing,
  runOnJS,
} from 'react-native-reanimated';
import Svg, { Circle } from 'react-native-svg';

const { width } = Dimensions.get('window');

// ── Hold-to-confirm Circular Progress ──
function HoldToConfirmRing({
  size = 80,
  strokeWidth = 4,
  color = '#C9A876',
  onComplete,
}: {
  size?: number;
  strokeWidth?: number;
  color?: string;
  onComplete: () => void;
}) {
  const [holding, setHolding] = useState(false);
  const progress = useSharedValue(0);

  const cx = size / 2;
  const r = (size - strokeWidth) / 2;
  const circ = 2 * Math.PI * r;

  const handlePressIn = () => {
    setHolding(true);
    // Fill over 2 seconds
    progress.value = withTiming(1, { duration: 2000, easing: Easing.linear }, (finished) => {
      if (finished) {
        runOnJS(onComplete)();
      }
    });
  };

  const handlePressOut = () => {
    setHolding(false);
    // Quickly drain back to 0
    progress.value = withTiming(0, { duration: 300, easing: Easing.out(Easing.quad) });
  };

  const animatedProps = useAnimatedStyle(() => ({
    strokeDashoffset: circ * (1 - progress.value),
  }));

  return (
    <View style={styles.holdWrap}>
      <TouchableOpacity
        activeOpacity={1}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}
      >
        <Svg width={size} height={size} style={{ position: 'absolute' }}>
          {/* Background track */}
          <Circle
            cx={cx} cy={cx} r={r}
            stroke={`${color}33`}
            strokeWidth={strokeWidth}
            fill="none"
          />
          {/* Animated fill */}
          <AnimatedCircle
            cx={cx} cy={cx} r={r}
            stroke={color}
            strokeWidth={strokeWidth}
            fill="none"
            strokeDasharray={circ}
            strokeLinecap="round"
            transform={`rotate(-90 ${cx} ${cx})`}
            animatedProps={animatedProps}
          />
        </Svg>
        <Text style={[styles.holdText, { color, opacity: holding ? 1 : 0.6 }]}>
          {holding ? 'Keep holding' : 'Hold to end'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

export default function WalkSessionScreen() {
  const { theme: T } = useTheme();
  const [steps, setSteps] = useState(0);

  // Load steps on mount
  useEffect(() => {
    const loadSteps = async () => {
      try {
        const today = new Date().toISOString().split('T')[0];
        const storedData = await AsyncStorage.getItem('@daily_steps');
        if (storedData) {
          const { date, count } = JSON.parse(storedData);
          if (date === today) {
            setSteps(count);
          } else {
            setSteps(0);
          }
        }
      } catch (err) {
        console.error(err);
      }
    };
    loadSteps();
  }, []);

  // Simulate walking
  useEffect(() => {
    const timer = setInterval(() => {
      setSteps(s => s + 2);
    }, 1200);
    return () => clearInterval(timer);
  }, []);

  const handleEnd = async () => {
    try {
      const today = new Date().toISOString().split('T')[0];
      await AsyncStorage.setItem('@daily_steps', JSON.stringify({ date: today, count: steps }));
    } catch (err) {
      console.error('Failed to save steps', err);
    }
    router.back();
  };

  return (
    <View style={[styles.root, { backgroundColor: T.bg0 }]}>
      
      <PopIn delay={0} style={styles.header}>
        <Text style={[styles.eyebrow, { color: T.gold }]}>Terminal 2 Walk</Text>
        <Text style={[styles.subtitle, { color: T.textSub }]}>Pace: Moderate</Text>
      </PopIn>

      {/* ── Central breathing orb ── */}
      <View style={styles.orbWrap}>
        <BreathingGlow duration={4000}>
          <View style={[styles.orbGlow, { backgroundColor: T.goldDim }]} />
        </BreathingGlow>

        <BreathingGlow duration={3500}>
          <View style={[styles.orbGlowInner, { backgroundColor: T.goldGlow }]} />
        </BreathingGlow>
        
        <View style={styles.stepDisplay}>
          <Text style={[styles.stepNum, { color: T.text }]}>{steps.toLocaleString()}</Text>
          <Text style={[styles.stepLbl, { color: T.textSub }]}>steps</Text>
        </View>
      </View>

      {/* ── Hold to end interaction ── */}
      <PopIn delay={300} style={styles.footer}>
        <HoldToConfirmRing
          size={140}
          color={T.gold}
          onComplete={handleEnd}
        />
      </PopIn>

    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, alignItems: 'center', justifyContent: 'space-between', paddingVertical: 80 },

  header: { alignItems: 'center' },
  eyebrow: {
    fontFamily: FONTS.caption,
    fontStyle: 'italic',
    fontSize: 16,
    letterSpacing: 0.5,
  },
  subtitle: {
    fontFamily: FONTS.caption,
    fontSize: 14,
    marginTop: 6,
  },

  orbWrap: {
    width: width,
    height: width,
    alignItems: 'center',
    justifyContent: 'center',
  },
  orbGlow: {
    position: 'absolute',
    width: width * 0.8,
    height: width * 0.8,
    borderRadius: width * 0.4,
  },
  orbGlowInner: {
    position: 'absolute',
    width: width * 0.6,
    height: width * 0.6,
    borderRadius: width * 0.3,
  },
  stepDisplay: {
    alignItems: 'center',
    position: 'absolute',
  },
  stepNum: {
    fontFamily: FONTS.display,
    fontSize: 72,
    letterSpacing: -2,
    lineHeight: 80,
  },
  stepLbl: {
    fontFamily: FONTS.caption,
    fontSize: 16,
    letterSpacing: 1,
    marginTop: 4,
  },

  footer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  
  holdWrap: {
    alignItems: 'center',
  },
  holdText: {
    fontFamily: FONTS.caption,
    fontSize: 12,
    letterSpacing: 0.5,
  },
});
