import React, { useRef } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ConfettiCannon from 'react-native-confetti-cannon';
import { P, FONTS, SHADOW } from '../../constants/theme';
import { FlameSVG, CrownSVG } from '../../components/svg/illustrations';
import { PopInView, AnimatedFlame, PressableScale } from '../../components/animations';
import DCard from '../../components/ui/DCard';

const CAL_DAYS = [
  { lbl: 'M', date: 16, on: true  },
  { lbl: 'T', date: 17, on: true  },
  { lbl: 'W', date: 18, on: true  },
  { lbl: 'T', date: 19, on: true  },
  { lbl: 'F', date: 20, on: true  },
  { lbl: 'S', date: 21, on: false },
  { lbl: 'S', date: 22, on: true  },
];

const STATS = [
  { label: 'Steps',    value: '247,532' },
  { label: 'Airports', value: '8'       },
  { label: 'Coins',    value: '12,840'  },
  { label: 'Rewards',  value: '23'      },
];

export default function ProfileScreen() {
  const confettiRef = useRef<ConfettiCannon>(null);

  return (
    <View style={styles.root}>
      <SafeAreaView style={styles.safe} edges={['top']}>
        <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>

          {/* ── Profile header ── */}
          <PopInView delay={0}>
            <View style={styles.profileHeader}>
              {/* Avatar */}
              <View style={styles.avatarRing}>
                <View style={styles.avatarInner}>
                  <Text style={styles.avatarText}>M</Text>
                </View>
              </View>

              <Text style={styles.userName}>Maya Sharma</Text>
              <Text style={styles.userEmail}>maya.sharma@gmail.com</Text>

              <View style={styles.levelBadge}>
                <Text style={styles.levelText}>Level 12 Explorer</Text>
              </View>

              {/* Quick stats strip */}
              <View style={styles.quickStats}>
                {[
                  { val: '15',    lbl: 'Day Streak'    },
                  { val: '6,842', lbl: "Today's Steps" },
                  { val: '2,450', lbl: 'Coins'         },
                ].map((s, i) => (
                  <View key={i} style={[styles.quickStat, i < 2 && styles.quickStatBorder]}>
                    <Text style={styles.quickStatVal}>{s.val}</Text>
                    <Text style={styles.quickStatLbl}>{s.lbl}</Text>
                  </View>
                ))}
              </View>
            </View>
          </PopInView>

          <View style={styles.divider} />

          <View style={styles.content}>

            {/* ── Streak ── */}
            <PopInView delay={100}>
              <View style={styles.sectionTitleRow}>
                <AnimatedFlame>
                  <FlameSVG size={20} active />
                </AnimatedFlame>
                <Text style={styles.sectionTitle}>Streak · 15 Days</Text>
              </View>
              <DCard style={styles.streakCard}>
                <View style={styles.calRow}>
                  {CAL_DAYS.map((d, i) => (
                    <View key={i} style={styles.calDay}>
                      {d.on ? (
                        <AnimatedFlame>
                          <FlameSVG size={20} active />
                        </AnimatedFlame>
                      ) : (
                        <FlameSVG size={20} active={false} />
                      )}
                      <View style={[styles.dateCircle, d.on && styles.dateCircleActive]}>
                        <Text style={[styles.dateText, d.on && styles.dateTextActive]}>
                          {d.date}
                        </Text>
                      </View>
                      <Text style={styles.dayLbl}>{d.lbl}</Text>
                    </View>
                  ))}
                </View>
              </DCard>
            </PopInView>

            {/* ── Lifetime stats ── */}
            <View style={styles.statsSection}>
              <Text style={styles.sectionLabel}>LIFETIME STATS</Text>
              <View style={styles.statsGrid}>
                {STATS.map((s, i) => (
                  <PopInView key={i} delay={180 + i * 60} style={{ width: '48%' }}>
                    <View style={styles.statCard}>
                      <Text style={styles.statVal}>{s.value}</Text>
                      <Text style={styles.statLbl}>{s.label}</Text>
                    </View>
                  </PopInView>
                ))}
              </View>
            </View>

            {/* ── Pro banner ── */}
            <PopInView delay={340}>
              <View style={styles.proBanner}>
                <View style={styles.proLeft}>
                  <View style={styles.proTitleRow}>
                    <CrownSVG size={22} />
                    <Text style={styles.proTitle}>AeroStep Pro</Text>
                  </View>
                  <Text style={styles.proSub}>2× coins · Priority rewards · No ads</Text>
                </View>
                <PressableScale onPress={() => confettiRef.current?.start()}>
                  <View style={styles.upgradeBtn}>
                    <Text style={styles.upgradeText}>Upgrade</Text>
                  </View>
                </PressableScale>
              </View>
            </PopInView>

          </View>
        </ScrollView>

        <ConfettiCannon
          count={50}
          origin={{ x: -10, y: 0 }}
          autoStart={false}
          ref={confettiRef}
          fadeOut
          colors={['#0D0D0D', '#4B5563', '#9CA3AF', '#E5E7EB']}
        />
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root:      { flex: 1, backgroundColor: P.bgDeep },
  safe:      { flex: 1 },
  container: { paddingBottom: 36 },

  // Profile header
  profileHeader: {
    alignItems:        'center',
    paddingTop:        24,
    paddingBottom:     0,
    paddingHorizontal: 20,
    backgroundColor:   P.bg,
  },
  avatarRing: {
    padding:         2,
    borderRadius:    26,
    borderWidth:     2,
    borderColor:     P.text,
  },
  avatarInner: {
    width:           80,
    height:          80,
    borderRadius:    22,
    backgroundColor: P.bgMid,
    alignItems:      'center',
    justifyContent:  'center',
  },
  avatarText: { fontFamily: FONTS.display, fontSize: 34, color: P.text },
  userName: {
    fontFamily:    FONTS.display,
    fontSize:      22,
    color:         P.text,
    marginTop:     12,
    letterSpacing: -0.3,
  },
  userEmail: { fontFamily: FONTS.caption, fontSize: 13, color: P.textMuted, marginTop: 2 },
  levelBadge: {
    flexDirection:     'row',
    alignItems:        'center',
    marginTop:         10,
    paddingHorizontal: 12,
    paddingVertical:   5,
    borderRadius:      20,
    borderWidth:       1,
    borderColor:       P.border,
    backgroundColor:   P.bgMid,
  },
  levelText: { fontFamily: FONTS.heading, fontSize: 12, color: P.textSub },

  quickStats: {
    flexDirection:  'row',
    marginTop:      18,
    marginBottom:   0,
    borderTopWidth: 1,
    borderTopColor: P.border,
    paddingTop:     16,
    paddingBottom:  16,
    width:          '100%',
  },
  quickStat:       { flex: 1, alignItems: 'center' },
  quickStatBorder: { borderRightWidth: 1, borderRightColor: P.border },
  quickStatVal: { fontFamily: FONTS.display, fontSize: 18, color: P.text, letterSpacing: -0.3 },
  quickStatLbl: { fontFamily: FONTS.caption, fontSize: 10, color: P.textMuted, marginTop: 2 },

  divider: { height: 1, backgroundColor: P.border },

  content: { padding: 20, gap: 20, marginTop: 4 },

  sectionTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 10 },
  sectionTitle: { fontFamily: FONTS.display, fontSize: 18, color: P.text, letterSpacing: -0.2 },
  sectionLabel: {
    fontFamily:    FONTS.caption,
    fontSize:      10,
    color:         P.textMuted,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    marginBottom:  12,
  },

  streakCard: { padding: 0 },
  calRow:     { flexDirection: 'row', justifyContent: 'space-between', padding: 14 },
  calDay:     { alignItems: 'center', gap: 5 },
  dateCircle: {
    width:           30,
    height:          30,
    borderRadius:    8,
    alignItems:      'center',
    justifyContent:  'center',
    backgroundColor: P.bgMid,
    borderWidth:     1,
    borderColor:     P.border,
  },
  dateCircleActive: {
    backgroundColor: P.text,
    borderColor:     P.text,
  },
  dateText:       { fontFamily: FONTS.display, fontSize: 12, color: P.textSub },
  dateTextActive: { color: P.bg },
  dayLbl: { fontFamily: FONTS.caption, fontSize: 9, color: P.textMuted, letterSpacing: 0.3 },

  statsSection: {},
  statsGrid:    { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  statCard: {
    borderRadius:    14,
    borderWidth:     1,
    borderColor:     P.border,
    backgroundColor: P.bg,
    paddingHorizontal: 14,
    paddingVertical:   18,
    alignItems:        'center',
    ...SHADOW.sm,
  },
  statVal: {
    fontFamily:    FONTS.display,
    fontSize:      20,
    color:         P.text,
    letterSpacing: -0.3,
  },
  statLbl: { fontFamily: FONTS.caption, fontSize: 11, color: P.textMuted, marginTop: 3 },

  // Pro banner
  proBanner: {
    flexDirection:     'row',
    alignItems:        'center',
    justifyContent:    'space-between',
    borderRadius:      14,
    borderWidth:       1,
    borderColor:       P.borderMed,
    backgroundColor:   P.bg,
    paddingHorizontal: 16,
    paddingVertical:   16,
    ...SHADOW.sm,
  },
  proLeft:     { flex: 1 },
  proTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 4 },
  proTitle: { fontFamily: FONTS.display, fontSize: 18, color: P.text, letterSpacing: -0.2 },
  proSub:   { fontFamily: FONTS.caption, fontSize: 12, color: P.textMuted },
  upgradeBtn: {
    borderRadius:    10,
    paddingHorizontal: 16,
    paddingVertical:   10,
    backgroundColor:   P.text,
  },
  upgradeText: { fontFamily: FONTS.heading, fontSize: 13, color: P.bg },
});
