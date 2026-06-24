import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { useTheme } from '../../constants/ThemeContext';
import { FONTS } from '../../constants/theme';
import { GlobeSVG, FlameSVG, CrownSVG } from '../../components/svg/illustrations';
import { BreathingGlow, PopIn, PressScale } from '../../components/animations';

const CALENDAR = [
  { lbl: 'M', date: 16, on: true  },
  { lbl: 'T', date: 17, on: true  },
  { lbl: 'W', date: 18, on: true  },
  { lbl: 'T', date: 19, on: true  },
  { lbl: 'F', date: 20, on: true  },
  { lbl: 'S', date: 21, on: false },
  { lbl: 'S', date: 22, on: true  },
];

const STATS = [
  { val: '247,532', lbl: 'Total Steps' },
  { val: '8',       lbl: 'Airports'    },
  { val: '12,840',  lbl: 'Coins'       },
  { val: '23',      lbl: 'Rewards'     },
  { val: '15',      lbl: 'Day Streak'  },
  { val: 'Gold',    lbl: 'Tier'        },
];

export default function ProfileScreen() {
  const { theme: T } = useTheme();
  const s = makeStyles(T);

  return (
    <View style={s.root}>
      <ScrollView style={s.scroll} contentContainerStyle={s.container} showsVerticalScrollIndicator={false}>
        
        {/* ── Globe + streak hero ── */}
        <View style={s.heroSection}>
          {/* Background glow behind globe */}
          <BreathingGlow duration={5000}>
            <View style={[s.globeGlow, { backgroundColor: T.goldGlow }]} />
          </BreathingGlow>
          
          <GlobeSVG size={160} stroke={T.gold} />
          
          {/* User info */}
          <PopIn delay={100} style={s.userInfo}>
            <View style={[s.avatar, { backgroundColor: T.bg3, borderColor: T.borderHi }]}>
              <Text style={[s.avatarText, { color: T.text }]}>M</Text>
            </View>
            <Text style={[s.userName, { color: T.text }]}>Maya Sharma</Text>
            <Text style={[s.userSub, { color: T.textSub }]}>Gold Member · Since 2023</Text>
          </PopIn>
          
          {/* Streak numeral */}
          <PopIn delay={200} style={s.streakWrap}>
            <Text style={s.eyebrow}>Trip Streak</Text>
            <View style={s.streakNumeralWrap}>
              <BreathingGlow duration={3000}>
                <View style={[s.streakGlow, { backgroundColor: T.goldGlow }]} />
              </BreathingGlow>
              <Text style={[s.streakNumeral, { color: T.text }]}>15</Text>
            </View>
            <Text style={[s.streakSub, { color: T.textSub }]}>consecutive days</Text>
          </PopIn>
        </View>

        {/* ── Streak calendar ── */}
        <PopIn delay={280}>
          <Text style={[s.eyebrow, s.sectionLabel]}>This Week</Text>
          <View style={[s.calendarCard, { backgroundColor: T.bg3, borderColor: T.border }]}>
            {CALENDAR.map((d, i) => (
              <View key={i} style={s.calDay}>
                <View style={[
                  s.calIconWrap,
                  {
                    backgroundColor: d.on ? T.goldDim : T.bg4,
                    borderColor: d.on ? T.borderHi : T.border,
                  }
                ]}>
                  {d.on ? (
                    <FlameSVG size={18} stroke={T.gold} active />
                  ) : (
                    <View style={[s.calDot, { backgroundColor: T.bg2, borderColor: T.border }]} />
                  )}
                </View>
                <Text style={[s.calDate, { color: d.on ? T.text : T.textDim }]}>{d.date}</Text>
                <Text style={[s.calLbl, { color: T.textDim }]}>{d.lbl}</Text>
              </View>
            ))}
          </View>
        </PopIn>

        {/* ── Lifetime stats grid ── */}
        <PopIn delay={360}>
          <Text style={[s.eyebrow, s.sectionLabel, { marginTop: 24 }]}>Lifetime Stats</Text>
          <View style={s.statsGrid}>
            {STATS.map((stat, i) => (
              <View key={i} style={[s.statCard, { backgroundColor: T.bg3, borderColor: T.border }]}>
                <Text style={[
                  s.statVal,
                  { color: i === 5 ? T.gold : T.text },
                  i === 0 && { fontSize: 17 } // Make total steps slightly smaller to fit
                ]}>
                  {stat.val}
                </Text>
                <Text style={[s.statLbl, { color: T.textDim }]}>{stat.lbl}</Text>
              </View>
            ))}
          </View>
        </PopIn>

        {/* ── Pro tier banner ── */}
        <PopIn delay={450}>
          <PressScale>
            <View style={[s.proBanner, { backgroundColor: T.bg3, borderColor: T.borderHi }]}>
              <View style={s.proLeft}>
                <CrownSVG size={24} stroke={T.gold} />
                <View>
                  <Text style={[s.proTitle, { color: T.text }]}>AeroStep Pro</Text>
                  <Text style={[s.proSub, { color: T.textSub }]}>2× coins · Priority access</Text>
                </View>
              </View>
              <View style={[s.proBtn, { backgroundColor: T.goldDim, borderColor: T.borderHi }]}>
                <Text style={[s.proBtnLbl, { color: T.gold }]}>Upgrade</Text>
              </View>
            </View>
          </PressScale>
        </PopIn>

        <View style={{ height: 32 }} />
      </ScrollView>
    </View>
  );
}

const makeStyles = (T: ReturnType<typeof useTheme>['theme']) =>
  StyleSheet.create({
    root:   { flex: 1, backgroundColor: T.bg1 },
    scroll: { flex: 1 },
    container: { paddingTop: 20, paddingHorizontal: 20 },

    eyebrow: {
      fontFamily:    FONTS.caption,
      fontStyle:     'italic',
      fontSize:      13,
      color:         T.textSub,
      letterSpacing: 0.1,
    },
    sectionLabel: {
      marginBottom: 12,
    },

    // Hero
    heroSection: {
      alignItems: 'center',
      paddingVertical: 12,
      position: 'relative',
    },
    globeGlow: {
      position: 'absolute',
      width: 220, height: 220,
      borderRadius: 110,
      top: -20,
    },
    userInfo: {
      alignItems: 'center',
      marginTop: 20,
    },
    avatar: {
      width: 64, height: 64,
      borderRadius: 20,
      borderWidth: 2,
      alignItems: 'center', justifyContent: 'center',
      marginBottom: 12,
    },
    avatarText: {
      fontFamily: FONTS.display,
      fontSize: 28,
    },
    userName: {
      fontFamily: FONTS.heading,
      fontSize: 20,
      letterSpacing: -0.3,
    },
    userSub: {
      fontFamily: FONTS.caption,
      fontSize: 13,
      marginTop: 3,
    },

    streakWrap: {
      alignItems: 'center',
      marginTop: 36,
      marginBottom: 16,
    },
    streakNumeralWrap: {
      position: 'relative',
      marginVertical: 4,
    },
    streakGlow: {
      position: 'absolute',
      top: -10, left: -10, right: -10, bottom: -10,
      borderRadius: 50,
    },
    streakNumeral: {
      fontFamily: FONTS.display,
      fontSize: 72,
      letterSpacing: -2,
      lineHeight: 80,
    },
    streakSub: {
      fontFamily: FONTS.caption,
      fontSize: 14,
      letterSpacing: 0.4,
    },

    // Calendar
    calendarCard: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      padding: 16,
      borderRadius: 20,
      borderWidth: 1,
    },
    calDay: {
      alignItems: 'center',
      gap: 6,
    },
    calIconWrap: {
      width: 36, height: 36,
      borderRadius: 10,
      borderWidth: 1,
      alignItems: 'center', justifyContent: 'center',
    },
    calDot: {
      width: 8, height: 8,
      borderRadius: 4,
      borderWidth: 1,
    },
    calDate: {
      fontFamily: FONTS.body,
      fontSize: 11,
    },
    calLbl: {
      fontFamily: FONTS.caption,
      fontSize: 9,
      letterSpacing: 0.4,
    },

    // Stats Grid
    statsGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 8,
    },
    statCard: {
      width: '31.5%', // approx 3 columns
      paddingVertical: 16,
      paddingHorizontal: 8,
      borderRadius: 16,
      borderWidth: 1,
      alignItems: 'center',
    },
    statVal: {
      fontFamily: FONTS.display,
      fontSize: 20,
      letterSpacing: -0.5,
    },
    statLbl: {
      fontFamily: FONTS.caption,
      fontSize: 10,
      marginTop: 4,
      letterSpacing: 0.4,
    },

    // Pro banner
    proBanner: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: 18,
      borderRadius: 20,
      borderWidth: 1,
      marginTop: 24,
    },
    proLeft: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 14,
    },
    proTitle: {
      fontFamily: FONTS.heading,
      fontSize: 16,
      letterSpacing: -0.2,
    },
    proSub: {
      fontFamily: FONTS.caption,
      fontSize: 12,
      marginTop: 3,
    },
    proBtn: {
      paddingHorizontal: 16,
      paddingVertical: 8,
      borderRadius: 50,
      borderWidth: 1,
    },
    proBtnLbl: {
      fontFamily: FONTS.heading,
      fontSize: 13,
      letterSpacing: -0.1,
    },
  });
