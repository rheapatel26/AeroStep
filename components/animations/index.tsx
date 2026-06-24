import React, { useEffect } from 'react';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withSequence,
  withTiming,
  withDelay,
  Easing,
} from 'react-native-reanimated';
import Svg, { Circle } from 'react-native-svg';

// ── Easing constants — smooth & intentional, never elastic ──
const ease  = Easing.inOut(Easing.ease);
const easeQ = Easing.inOut(Easing.quad);

// ── Slow breathing glow (Forest / Breathwrk style) ──
export function BreathingGlow({ children, duration = 4000 }: { children: React.ReactNode; duration?: number }) {
  const opacity = useSharedValue(0.5);
  const scale   = useSharedValue(1);

  useEffect(() => {
    opacity.value = withRepeat(
      withSequence(
        withTiming(1,   { duration, easing: ease }),
        withTiming(0.5, { duration, easing: ease }),
      ),
      -1,
      false,
    );
    scale.value = withRepeat(
      withSequence(
        withTiming(1.06, { duration, easing: ease }),
        withTiming(1,    { duration, easing: ease }),
      ),
      -1,
      false,
    );
  }, []);

  const style = useAnimatedStyle(() => ({
    opacity:   opacity.value,
    transform: [{ scale: scale.value }],
  }));

  return <Animated.View style={style}>{children}</Animated.View>;
}

// ── Plane float — gentle drift, no bounce ──
export function PlaneFloat({ children }: { children: React.ReactNode }) {
  const ty = useSharedValue(0);
  const tx  = useSharedValue(0);

  useEffect(() => {
    ty.value = withRepeat(
      withSequence(
        withTiming(-10, { duration: 3200, easing: ease }),
        withTiming(0,   { duration: 3200, easing: ease }),
      ),
      -1,
      false,
    );
    tx.value = withRepeat(
      withSequence(
        withTiming(5,  { duration: 4800, easing: ease }),
        withTiming(0,  { duration: 4800, easing: ease }),
      ),
      -1,
      false,
    );
  }, []);

  const style = useAnimatedStyle(() => ({
    transform: [{ translateY: ty.value }, { translateX: tx.value }],
  }));

  return <Animated.View style={style}>{children}</Animated.View>;
}

// ── Slow pop-in — fade + subtle translate, 450ms ──
export function PopIn({ children, delay = 0, style: ext }: { children: React.ReactNode; delay?: number; style?: object }) {
  const opacity = useSharedValue(0);
  const ty      = useSharedValue(10);

  useEffect(() => {
    opacity.value = withDelay(delay, withTiming(1,  { duration: 450, easing: ease }));
    ty.value      = withDelay(delay, withTiming(0,  { duration: 450, easing: ease }));
  }, []);

  const style = useAnimatedStyle(() => ({
    opacity:   opacity.value,
    transform: [{ translateY: ty.value }],
  }));

  return <Animated.View style={[style, ext]}>{children}</Animated.View>;
}

// ── Slide up — 500ms ──
export function SlideUp({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const opacity = useSharedValue(0);
  const ty      = useSharedValue(24);

  useEffect(() => {
    opacity.value = withDelay(delay, withTiming(1,  { duration: 500, easing: ease }));
    ty.value      = withDelay(delay, withTiming(0,  { duration: 500, easing: ease }));
  }, []);

  const style = useAnimatedStyle(() => ({
    opacity:   opacity.value,
    transform: [{ translateY: ty.value }],
  }));

  return <Animated.View style={style}>{children}</Animated.View>;
}

// ── Gentle press scale — 98%, 200ms, no flash ──
export function PressScale({ children, onPress, style: ext }: { children: React.ReactNode; onPress?: () => void; style?: object }) {
  const scale = useSharedValue(1);

  const animStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

  const pressIn  = () => { scale.value = withTiming(0.97, { duration: 150, easing: easeQ }); };
  const pressOut = () => { scale.value = withTiming(1,    { duration: 200, easing: easeQ }); };

  return (
    <Animated.View style={[animStyle, ext]}>
      <Animated.View
        onStartShouldSetResponder={() => true}
        onResponderGrant={pressIn}
        onResponderRelease={() => { pressOut(); onPress?.(); }}
        onResponderTerminate={pressOut}
      >
        {children}
      </Animated.View>
    </Animated.View>
  );
}

// ── Animated progress bar — fills from 0, ease-out ──
export function AnimatedBar({
  progress,
  color,
  height = 3,
  delay  = 400,
}: {
  progress: number;
  color:    string;
  height?:  number;
  delay?:   number;
}) {
  const width = useSharedValue(0);

  useEffect(() => {
    width.value = withDelay(
      delay,
      withTiming(progress * 100, { duration: 1400, easing: Easing.out(Easing.cubic) }),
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

// ── Multi-ring circular progress — Breathwrk style ──
// (Pure SVG, no Reanimated needed for static version)
export function MultiRing({
  progress = 0.68,
  size     = 220,
  gold     = '#C9A876',
  trackColor = 'rgba(201,168,118,0.12)',
}: {
  progress?:    number;
  size?:        number;
  gold?:        string;
  trackColor?:  string;
}) {
  const cx     = size / 2;
  const mainR  = size * 0.38;
  const circ   = 2 * Math.PI * mainR;
  const offset = circ * (1 - Math.min(progress, 1));

  // Tip dot position
  const angle = -Math.PI / 2 + progress * 2 * Math.PI;
  const tipX  = cx + mainR * Math.cos(angle);
  const tipY  = cx + mainR * Math.sin(angle);

  return (
    <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      {/* Decorative ambient rings */}
      {[0.46, 0.41, 0.35, 0.29].map((r, i) => (
        <Circle
          key={i}
          cx={cx} cy={cx} r={size * r}
          fill="none"
          stroke={gold}
          strokeWidth={1}
          opacity={0.05 + i * 0.03}
        />
      ))}
      {/* Track */}
      <Circle cx={cx} cy={cx} r={mainR} fill="none" stroke={trackColor} strokeWidth="2.5" />
      {/* Progress arc */}
      <Circle
        cx={cx} cy={cx} r={mainR}
        fill="none"
        stroke={gold}
        strokeWidth="2.5"
        strokeDasharray={`${circ}`}
        strokeDashoffset={offset}
        strokeLinecap="round"
        transform={`rotate(-90 ${cx} ${cx})`}
        opacity={0.92}
      />
      {/* Tip glow dot */}
      {progress > 0.02 && (
        <>
          <Circle cx={tipX} cy={tipY} r="6" fill={gold} opacity={0.2} />
          <Circle cx={tipX} cy={tipY} r="3" fill={gold} opacity={0.9} />
        </>
      )}
    </Svg>
  );
}

// ── Footstep pulse — for trail decorations ──
export function StepPulse({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const opacity = useSharedValue(0.12);

  useEffect(() => {
    opacity.value = withDelay(
      delay,
      withRepeat(
        withSequence(
          withTiming(0.55, { duration: 600, easing: ease }),
          withTiming(0.12, { duration: 600, easing: ease }),
        ),
        -1,
        false,
      ),
    );
  }, []);

  const style = useAnimatedStyle(() => ({ opacity: opacity.value }));
  return <Animated.View style={style}>{children}</Animated.View>;
}

// ── Flame flicker — subtle scale + rotate ──
export function FlameFlicker({ children }: { children: React.ReactNode }) {
  const scaleY = useSharedValue(1);

  useEffect(() => {
    scaleY.value = withRepeat(
      withSequence(
        withTiming(1.08, { duration: 340, easing: easeQ }),
        withTiming(0.95, { duration: 240, easing: easeQ }),
        withTiming(1,    { duration: 200, easing: easeQ }),
      ),
      -1,
      false,
    );
  }, []);

  const style = useAnimatedStyle(() => ({
    transform: [{ scaleY: scaleY.value }],
  }));

  return <Animated.View style={style}>{children}</Animated.View>;
}
