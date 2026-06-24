import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import * as Location from 'expo-location';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useTheme } from '../../constants/ThemeContext';
import { FONTS, cardShadow, glowShadow } from '../../constants/theme';
import {
  BellIcon,
  MapPinIcon,
  CoffeeIcon,
  BriefcaseIcon,
  WifiIcon,
  GiftIcon,
  ChevronRightIcon,
  FootprintSVG,
} from '../../components/svg/illustrations';
import {
  MultiRing,
  BreathingGlow,
  AnimatedBar,
  PopIn,
  StepPulse,
  PressScale,
} from '../../components/animations';

const { width } = Dimensions.get('window');

const GOAL  = 10000;

const OFFERS = [
  { Icon: CoffeeIcon,    name: 'Plaza Premium Lounge',  sub: 'T2 · 3 min walk',   coins: 2000 },
  { Icon: BriefcaseIcon, name: 'Duty Free',             sub: 'T2 · Arrivals',      coins: 1200 },
  { Icon: WifiIcon,      name: 'AeroWifi Premium',      sub: 'All Terminals · 1h', coins: 400  },
  { Icon: GiftIcon,      name: 'IndiGo Miles Voucher',  sub: 'Transfer · Anytime', coins: 500  },
];

export default function HomeScreen() {
  const { theme: T } = useTheme();
  const s = makeStyles(T);

  const [steps, setSteps] = useState(0);
  const [locationName, setLocationName] = useState('Finding nearest airport...');
  const [terminalName, setTerminalName] = useState('Terminal 1');

  useEffect(() => {
    // 1. Check daily step count in AsyncStorage
    const checkDailySteps = async () => {
      try {
        const today = new Date().toISOString().split('T')[0]; // "YYYY-MM-DD"
        const storedData = await AsyncStorage.getItem('@daily_steps');
        
        if (storedData) {
          const { date, count } = JSON.parse(storedData);
          if (date === today) {
            setSteps(count); // same day, load saved steps
          } else {
            // new day, reset to 0
            await AsyncStorage.setItem('@daily_steps', JSON.stringify({ date: today, count: 0 }));
            setSteps(0);
          }
        } else {
          // first time launch
          await AsyncStorage.setItem('@daily_steps', JSON.stringify({ date: today, count: 0 }));
          setSteps(0);
        }
      } catch (err) {
        console.error('Error loading steps', err);
      }
    };

    // 2. Fetch location & reverse geocode
    const fetchLocation = async () => {
      try {
        const { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== 'granted') {
          setLocationName('Location Access Denied');
          return;
        }

        const loc = await Location.getCurrentPositionAsync({});
        const geocode = await Location.reverseGeocodeAsync({
          latitude: loc.coords.latitude,
          longitude: loc.coords.longitude,
        });

        if (geocode && geocode.length > 0) {
          const city = geocode[0].city || geocode[0].subregion || 'Local';
          setLocationName(`${city} Airport`);
          setTerminalName('Terminal 1');
        } else {
          setLocationName('Unknown Airport');
        }
      } catch (err) {
        console.error('Error fetching location', err);
        setLocationName('Could not find location');
      }
    };

    checkDailySteps();
    fetchLocation();
  }, []);

  return (
    <View style={s.root}>
      <ScrollView
        style={s.scroll}
        contentContainerStyle={s.container}
        showsVerticalScrollIndicator={false}
      >

        {/* ── Location bar ── */}
        <PopIn delay={0}>
          <View style={s.locationRow}>
            <View>
              <Text style={s.eyebrow}>{terminalName}</Text>
              <View style={s.locationInner}>
                <MapPinIcon size={14} stroke={T.gold} />
                <Text style={s.locationText}>{locationName}</Text>
              </View>
            </View>
            <PressScale>
              <View style={s.bellBtn}>
                <BellIcon size={20} stroke={T.textSub} />
              </View>
            </PressScale>
          </View>
        </PopIn>

        {/* ── Step ring — focal point ── */}
        <View style={s.ringSection}>
          {/* Glow behind ring */}
          <BreathingGlow duration={4500}>
            <View style={[s.ringGlow, { backgroundColor: T.goldGlow }]} />
          </BreathingGlow>

          <PopIn delay={100}>
            <Text style={s.eyebrow}>Today's Progress</Text>
          </PopIn>

          <View style={s.ringWrap}>
            <MultiRing
              progress={steps / GOAL}
              size={224}
              gold={T.gold}
              trackColor={`${T.gold}22`}
            />
            {/* Center text */}
            <View style={s.ringCenter}>
              <Text style={[s.stepNumeral, { color: T.text }]}>
                {steps.toLocaleString()}
              </Text>
              <Text style={[s.stepSub, { color: T.textSub }]}>
                of {GOAL.toLocaleString()} steps
              </Text>
            </View>
          </View>

          {/* Quick stats row */}
          <PopIn delay={220}>
            <View style={[s.statsRow, { borderColor: T.border }]}>
              {[
                { val: '4.8 km', lbl: 'Distance' },
                { val: '312',    lbl: 'Calories'  },
                { val: '15 d',   lbl: 'Streak'    },
              ].map((stat, i) => (
                <View key={i} style={[s.statItem, i < 2 && { borderRightWidth: 1, borderRightColor: T.border }]}>
                  <Text style={[s.statVal, { color: T.text }]}>{stat.val}</Text>
                  <Text style={[s.statLbl, { color: T.textDim }]}>{stat.lbl}</Text>
                </View>
              ))}
            </View>
          </PopIn>
        </View>

        {/* ── Start Walk CTA ── */}
        <PopIn delay={300}>
          <PressScale onPress={() => router.push('/walk')} style={s.ctaWrap}>
            <View style={[s.ctaBtn, { backgroundColor: T.text }]}>
              <Text style={[s.ctaLabel, { color: T.bg0 }]}>
                Start Walking Session
              </Text>
            </View>
          </PressScale>
        </PopIn>

        {/* ── Footstep trail ── */}
        <View style={s.trailRow}>
          {[false, true, false, true, false, true].map((flip, i) => (
            <StepPulse key={i} delay={i * 200}>
              <FootprintSVG size={11} stroke={T.gold} flip={flip} />
            </StepPulse>
          ))}
        </View>

        {/* ── Daily challenge ── */}
        <PopIn delay={380}>
          <View style={[s.card, { backgroundColor: T.bg3, borderColor: T.border }]}>
            <View style={s.challengeHeader}>
              <View style={{ flex: 1 }}>
                <Text style={s.eyebrow}>Today's Challenge</Text>
                <Text style={[s.challengeTitle, { color: T.text }]}>Terminal Explorer</Text>
                <Text style={[s.challengeSub, { color: T.textSub }]}>
                  Walk all 3 terminals · 8,000 steps
                </Text>
              </View>
              <View style={[s.rewardPill, { backgroundColor: T.goldDim, borderColor: T.borderHi }]}>
                <Text style={[s.rewardText, { color: T.gold }]}>+250</Text>
                <Text style={[s.rewardSub, { color: T.gold }]}>AC</Text>
              </View>
            </View>
            <View style={[s.barTrack, { backgroundColor: T.bg4 }]}>
              <AnimatedBar progress={0.68} color={T.gold} height={3} />
            </View>
            <Text style={[s.barPct, { color: T.textSub }]}>68% complete</Text>
          </View>
        </PopIn>

        {/* ── Nearby offers ── */}
        <View style={s.sectionHeader}>
          <Text style={[s.sectionTitle, { color: T.text }]}>Nearby Offers</Text>
          <Text style={[s.seeAll, { color: T.gold }]}>See all</Text>
        </View>

        {OFFERS.map((offer, i) => (
          <PopIn key={i} delay={440 + i * 60}>
            <PressScale>
              <View style={[s.offerRow, { backgroundColor: T.bg3, borderColor: T.border }]}>
                <View style={[s.offerIcon, { backgroundColor: T.bg4 }]}>
                  <offer.Icon size={20} stroke={T.textSub} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={[s.offerName, { color: T.text }]}>{offer.name}</Text>
                  <Text style={[s.offerSub, { color: T.textDim }]}>{offer.sub}</Text>
                </View>
                <View style={{ alignItems: 'flex-end', marginRight: 4 }}>
                  <Text style={[s.offerCoins, { color: T.gold }]}>{offer.coins}</Text>
                  <Text style={[s.offerCoinLbl, { color: T.textDim }]}>coins</Text>
                </View>
                <ChevronRightIcon size={16} stroke={T.textDim} />
              </View>
            </PressScale>
          </PopIn>
        ))}

        <View style={{ height: 24 }} />
      </ScrollView>
    </View>
  );
}

const makeStyles = (T: ReturnType<typeof useTheme>['theme']) =>
  StyleSheet.create({
    root:   { flex: 1, backgroundColor: T.bg1 },
    scroll: { flex: 1 },
    container: { paddingTop: 8, paddingHorizontal: 20, gap: 10 },

    // Location
    locationRow:  { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', paddingTop: 4 },
    locationInner: { flexDirection: 'row', alignItems: 'center', gap: 5, marginTop: 4 },
    locationText:  { fontFamily: FONTS.caption, fontSize: 12, color: T.textSub, letterSpacing: 0.2 },
    bellBtn: {
      width: 40, height: 40, borderRadius: 12,
      backgroundColor: T.bg3, borderWidth: 1, borderColor: T.border,
      alignItems: 'center', justifyContent: 'center',
    },

    // Ring section
    ringSection: { alignItems: 'center', gap: 4, marginTop: 4 },
    ringGlow: {
      position: 'absolute', width: 280, height: 280,
      borderRadius: 140, opacity: 1,
    },
    ringWrap:   { position: 'relative', width: 224, height: 224 },
    ringCenter: {
      position: 'absolute', inset: 0,
      alignItems: 'center', justifyContent: 'center',
    },
    stepNumeral: {
      fontFamily:    FONTS.display,
      fontSize:      36,
      letterSpacing: -1.2,
      lineHeight:    40,
    },
    stepSub: {
      fontFamily: FONTS.caption,
      fontSize:   12,
      marginTop:  4,
      letterSpacing: 0.2,
    },

    // Stats row
    statsRow: {
      flexDirection: 'row',
      borderTopWidth: 1,
      borderBottomWidth: 1,
      width: width - 40,
      marginTop: 4,
    },
    statItem:  { flex: 1, alignItems: 'center', paddingVertical: 14 },
    statVal:   { fontFamily: FONTS.display, fontSize: 18, letterSpacing: -0.5 },
    statLbl:   { fontFamily: FONTS.caption, fontSize: 10, marginTop: 3, letterSpacing: 0.4 },

    // CTA
    ctaWrap: { width: '100%', marginTop: 6 },
    ctaBtn:  { borderRadius: 50, paddingVertical: 17, alignItems: 'center' },
    ctaLabel: { fontFamily: FONTS.heading, fontSize: 16, letterSpacing: -0.2 },

    // Trail
    trailRow: {
      flexDirection: 'row', justifyContent: 'center',
      alignItems: 'flex-end', gap: 8, marginVertical: 4,
    },

    // Challenge card
    card: { borderRadius: 20, borderWidth: 1, padding: 16, gap: 10 },
    challengeHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 },
    challengeTitle: { fontFamily: FONTS.display, fontSize: 18, letterSpacing: -0.4, marginTop: 3 },
    challengeSub:   { fontFamily: FONTS.caption, fontSize: 12, marginTop: 3 },
    rewardPill: {
      borderRadius: 10, borderWidth: 1,
      paddingHorizontal: 10, paddingVertical: 7,
      alignItems: 'center',
    },
    rewardText: { fontFamily: FONTS.display, fontSize: 15, letterSpacing: -0.3 },
    rewardSub:  { fontFamily: FONTS.caption, fontSize: 9, marginTop: 1 },
    barTrack:   { height: 3, borderRadius: 2, overflow: 'hidden' },
    barPct:     { fontFamily: FONTS.caption, fontSize: 11, letterSpacing: 0.2 },

    // Section header
    sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 },
    sectionTitle:  { fontFamily: FONTS.heading, fontSize: 17, letterSpacing: -0.3 },
    seeAll:        { fontFamily: FONTS.caption, fontSize: 13, letterSpacing: 0.1 },

    // Offer row
    offerRow: {
      flexDirection: 'row', alignItems: 'center',
      gap: 12, padding: 14, borderRadius: 18, borderWidth: 1,
    },
    offerIcon:   { width: 44, height: 44, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
    offerName:   { fontFamily: FONTS.body, fontSize: 14, letterSpacing: -0.1 },
    offerSub:    { fontFamily: FONTS.caption, fontSize: 11, marginTop: 2 },
    offerCoins:  { fontFamily: FONTS.display, fontSize: 14, letterSpacing: -0.3 },
    offerCoinLbl:{ fontFamily: FONTS.caption, fontSize: 9, marginTop: 1 },

    eyebrow: {
      fontFamily:    FONTS.caption,
      fontStyle:     'italic',
      fontSize:      13,
      color:         T.textSub,
      letterSpacing: 0.1,
    },
  });
