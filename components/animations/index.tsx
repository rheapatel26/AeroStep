import React, { useEffect } from 'react';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withSequence,
  withTiming,
  withSpring,
  withDelay,
  Easing,
} from 'react-native-reanimated';
import { View, StyleSheet } from 'react-native';
import Svg, { Circle, Defs, LinearGradient as SvgLinearGradient, Stop } from 'react-native-svg';
import { P } from '../../constants/theme';

// ── Gentle float sway (used for onboarding plane) ──
export function AnimatedAirplane({ children }: { children: React.ReactNode }) {
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);

  useEffect(() => {
    translateX.value = withRepeat(
      withSequence(
        withTiming(8,  { duration: 1100, easing: Easing.inOut(Easing.sin) }),
        withTiming(0,  { duration: 1100, easing: Easing.inOut(Easing.sin) }),
      ),
      -1,
      false,
    );
    translateY.value = withRepeat(
      withSequence(
        withTiming(-8, { duration: 1600, easing: Easing.inOut(Easing.sin) }),
        withTiming(0,  { duration: 1600, easing: Easing.inOut(Easing.sin) }),
      ),
      -1,
      false,
    );
  }, []);

  const style = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }, { translateY: translateY.value }],
  }));

  return <Animated.View style={style}>{children}</Animated.View>;
}

// ── Gentle bounce (used for coin elements) ──
export function AnimatedCoin({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  const translateY = useSharedValue(0);

  useEffect(() => {
    translateY.value = withDelay(
      delay,
      withRepeat(
        withSequence(
          withSpring(-8,  { damping: 5, stiffness: 100 }),
          withSpring(0,   { damping: 7, stiffness: 100 }),
        ),
        -1,
        false,
      ),
    );
  }, []);

  const style = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }));

  return <Animated.View style={style}>{children}</Animated.View>;
}

// ── Subtle pulse (used for glow / highlight elements) ──
export function AnimatedGlow({ children }: { children: React.ReactNode }) {
  const opacity = useSharedValue(0.6);

  useEffect(() => {
    opacity.value = withRepeat(
      withSequence(
        withTiming(1,   { duration: 1400, easing: Easing.inOut(Easing.sin) }),
        withTiming(0.6, { duration: 1400, easing: Easing.inOut(Easing.sin) }),
      ),
      -1,
      false,
    );
  }, []);

  const style = useAnimatedStyle(() => ({ opacity: opacity.value }));
  return <Animated.View style={style}>{children}</Animated.View>;
}

// ── Subtle flame flicker ──
export function AnimatedFlame({ children }: { children: React.ReactNode }) {
  const scaleY = useSharedValue(1);
  const rotate = useSharedValue(0);

  useEffect(() => {
    scaleY.value = withRepeat(
      withSequence(
        withTiming(1.1,  { duration: 320, easing: Easing.inOut(Easing.quad) }),
        withTiming(0.94, { duration: 220, easing: Easing.inOut(Easing.quad) }),
        withTiming(1,    { duration: 200, easing: Easing.inOut(Easing.quad) }),
      ),
      -1,
      false,
    );
    rotate.value = withRepeat(
      withSequence(
        withTiming(2,  { duration: 320 }),
        withTiming(-2, { duration: 320 }),
        withTiming(0,  { duration: 200 }),
      ),
      -1,
      false,
    );
  }, []);

  const style = useAnimatedStyle(() => ({
    transform: [{ scaleY: scaleY.value }, { rotate: `${rotate.value}deg` }],
  }));

  return <Animated.View style={style}>{children}</Animated.View>;
}

// ── Spring pop-in ──
export function PopInView({
  children,
  delay = 0,
  style: externalStyle,
}: {
  children: React.ReactNode;
  delay?: number;
  style?: object;
}) {
  const scale      = useSharedValue(0.88);
  const opacity    = useSharedValue(0);
  const translateY = useSharedValue(10);

  useEffect(() => {
    scale.value      = withDelay(delay, withSpring(1,    { damping: 16, stiffness: 220 }));
    opacity.value    = withDelay(delay, withTiming(1,    { duration: 260 }));
    translateY.value = withDelay(delay, withSpring(0,    { damping: 16, stiffness: 220 }));
  }, []);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }, { translateY: translateY.value }],
    opacity:   opacity.value,
  }));

  return <Animated.View style={[animStyle, externalStyle]}>{children}</Animated.View>;
}

// ── Footstep pulse ──
export function FootstepPulse({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  const opacity = useSharedValue(0.15);
  const scale   = useSharedValue(0.8);

  useEffect(() => {
    opacity.value = withDelay(
      delay,
      withRepeat(
        withSequence(
          withTiming(0.55, { duration: 520 }),
          withTiming(0.15, { duration: 520 }),
        ),
        -1,
        false,
      ),
    );
    scale.value = withDelay(
      delay,
      withRepeat(
        withSequence(
          withTiming(1,   { duration: 520 }),
          withTiming(0.8, { duration: 520 }),
        ),
        -1,
        false,
      ),
    );
  }, []);

  const style = useAnimatedStyle(() => ({
    opacity:   opacity.value,
    transform: [{ scale: scale.value }],
  }));

  return <Animated.View style={style}>{children}</Animated.View>;
}

// ── Animated progress bar ──
export function AnimatedProgressBar({
  progress,
  color,
  height = 4,
}: {
  progress: number;
  color: string;
  height?: number;
}) {
  const width = useSharedValue(0);

  useEffect(() => {
    width.value = withDelay(
      400,
      withSpring(progress * 100, { damping: 16, stiffness: 60 }),
    );
  }, [progress]);

  const style = useAnimatedStyle(() => ({
    width:           `${width.value}%` as any,
    height:          height,
    backgroundColor: color,
    borderRadius:    height / 2,
  }));

  return <Animated.View style={style} />;
}

// ── Circular progress ring — monochromatic (black arc on grey track) ──
export function ProgressRing({
  progress = 0.68,
  size     = 148,
}: {
  progress?: number;
  size?:     number;
}) {
  const r    = size / 2 - 14;
  const circ = 2 * Math.PI * r;
  const cx   = size / 2;
  const offset = circ * (1 - progress);

  return (
    <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      {/* Track */}
      <Circle
        cx={cx}
        cy={cx}
        r={r}
        fill="none"
        stroke="#E5E7EB"
        strokeWidth="8"
      />
      {/* Progress — solid black arc */}
      <Circle
        cx={cx}
        cy={cx}
        r={r}
        fill="none"
        stroke="#0D0D0D"
        strokeWidth="8"
        strokeDasharray={`${circ}`}
        strokeDashoffset={offset}
        strokeLinecap="round"
        transform={`rotate(-90 ${cx} ${cx})`}
      />
      {/* Tip dot */}
      <Circle cx={cx} cy={14} r="4" fill="#0D0D0D" />
    </Svg>
  );
}

// ── Walker sway ──
export function AnimatedWalker({ children }: { children: React.ReactNode }) {
  const translateX = useSharedValue(0);

  useEffect(() => {
    translateX.value = withRepeat(
      withSequence(
        withTiming(5,  { duration: 620, easing: Easing.inOut(Easing.quad) }),
        withTiming(0,  { duration: 620, easing: Easing.inOut(Easing.quad) }),
      ),
      -1,
      false,
    );
  }, []);

  const style = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  return <Animated.View style={style}>{children}</Animated.View>;
}

// ── Pressable scale (button spring feedback) ──
export function PressableScale({
  children,
  onPress,
  style: externalStyle,
}: {
  children:      React.ReactNode;
  onPress?:      () => void;
  style?:        object;
}) {
  const scale = useSharedValue(1);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn  = () => { scale.value = withSpring(0.96, { damping: 14, stiffness: 360 }); };
  const handlePressOut = () => { scale.value = withSpring(1,    { damping: 12, stiffness: 280 }); };

  return (
    <Animated.View style={[animStyle, externalStyle]}>
      <View
        onStartShouldSetResponder={() => true}
        onResponderGrant={handlePressIn}
        onResponderRelease={() => { handlePressOut(); onPress?.(); }}
        onResponderTerminate={handlePressOut}
      >
        {children}
      </View>
    </Animated.View>
  );
}
