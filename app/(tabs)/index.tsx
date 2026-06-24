import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { P, FONTS, SHADOW } from '../../constants/theme';
import DCard from '../../components/ui/DCard';
import {
  CoinSVG,
  FlameSVG,
  WalkerSVG,
  FootprintSVG,
  CoffeeSVG,
  SuitcaseSVG,
  BoardingPassSVG,
} from '../../components/svg/illustrations';
import {
  ProgressRing,
  AnimatedCoin,
  AnimatedWalker,
  FootstepPulse,
  AnimatedProgressBar,
  PopInView,
  AnimatedFlame,
} from '../../components/animations';

const steps = 6842;
const goal  = 10000;

export default function HomeScreen() {
  return (
    <View style={styles.root}>
      <SafeAreaView style={styles.safe} edges={['top']}>
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.container}
          showsVerticalScrollIndicator={false}
        >
          {/* ── Header ── */}
          <View style={styles.header}>
            <View>
              <Text style={styles.greeting}>Good afternoon,</Text>
              <Text style={styles.greetingName}>Maya</Text>
              <View style={styles.locationRow}>
                <View style={styles.terminalBadge}>
                  <Text style={styles.terminalText}>T2</Text>
                </View>
                <Text style={styles.locationText}>Terminal 2 · BLR Airport</Text>
              </View>
            </View>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>M</Text>
            </View>
          </View>

          {/* ── Divider ── */}
          <View style={styles.divider} />

          {/* ── Step counter card ── */}
          <PopInView delay={60}>
            <DCard style={styles.stepCard}>
              <View style={styles.stepCardInner}>
                {/* Ring */}
                <View style={styles.ringContainer}>
                  <ProgressRing progress={steps / goal} size={140} />
                  <View style={styles.ringCenter}>
                    <Text style={styles.stepCount}>{steps.toLocaleString()}</Text>
                    <Text style={styles.stepGoal}>/ {goal.toLocaleString()}</Text>
                    <Text style={styles.stepLabel}>steps</Text>
                  </View>
                </View>

                {/* Stats column */}
                <View style={styles.statsCol}>
                  {[
                    { label: 'Coins Today',  value: '682',     sub: 'AC' },
                    { label: 'Distance',      value: '4.8 km',  sub: null },
                    { label: 'Streak',        value: '15 days', sub: null },
                  ].map((s, i) => (
                    <PopInView key={i} delay={100 + i * 70}>
                      <View style={styles.statItem}>
                        <Text style={styles.statLabel}>{s.label}</Text>
                        <View style={styles.statValueRow}>
                          <Text style={styles.statValue}>{s.value}</Text>
                          {s.sub && <Text style={styles.statSub}>{s.sub}</Text>}
                        </View>
                      </View>
                    </PopInView>
                  ))}
                </View>
              </View>

              {/* Walker trail */}
              <View style={styles.trailRow}>
                {[false, true, false, true, false].map((flip, i) => (
                  <FootstepPulse key={i} delay={i * 200}>
                    <FootprintSVG size={11} flip={flip} />
                  </FootstepPulse>
                ))}
                <AnimatedWalker>
                  <WalkerSVG size={52} />
                </AnimatedWalker>
                {[0, 1, 2, 3].map((i) => (
                  <AnimatedCoin key={i} delay={i * 220}>
                    <CoinSVG size={11 + i * 2} />
                  </AnimatedCoin>
                ))}
              </View>
            </DCard>
          </PopInView>

          {/* ── Daily challenge ── */}
          <PopInView delay={180}>
            <DCard style={styles.challengeCard}>
              <View style={styles.challengeHeader}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.challengeEyebrow}>TODAY'S CHALLENGE</Text>
                  <Text style={styles.challengeTitle}>Terminal Explorer</Text>
                  <Text style={styles.challengeSub}>Walk all 3 terminals · 8,000 steps</Text>
                </View>
                <View style={styles.rewardBadge}>
                  <Text style={styles.rewardBadgeText}>+250</Text>
                  <Text style={styles.rewardBadgeSub}>AC</Text>
                </View>
              </View>

              <View style={styles.progressRow}>
                <View style={styles.progressBarWrap}>
                  <AnimatedProgressBar progress={0.68} color={P.text} height={4} />
                </View>
                <Text style={styles.progressPct}>68%</Text>
              </View>
            </DCard>
          </PopInView>

          {/* ── Nearby offers ── */}
          <View>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Nearby Offers</Text>
              <TouchableOpacity>
                <Text style={styles.seeAll}>See all</Text>
              </TouchableOpacity>
            </View>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.offersScroll}>
              {[
                { icon: <CoffeeSVG size={34} />,       name: 'Starbucks',     sub: 'T1 · Gate 14',  coins: 500 },
                { icon: <SuitcaseSVG size={30} />,      name: 'Duty Free',     sub: 'T2 · Arrivals', coins: 1200 },
                { icon: <BoardingPassSVG size={38} />,  name: 'IndiGo Lounge', sub: 'T3',            coins: 2000 },
              ].map((o, i) => (
                <PopInView key={i} delay={260 + i * 70}>
                  <View style={styles.offerCard}>
                    <View style={styles.offerIcon}>{o.icon}</View>
                    <Text style={styles.offerName}>{o.name}</Text>
                    <Text style={styles.offerSub}>{o.sub}</Text>
                    <View style={styles.offerCoinsRow}>
                      <Text style={styles.offerCoins}>{o.coins} AC</Text>
                    </View>
                  </View>
                </PopInView>
              ))}
            </ScrollView>
          </View>

        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root:   { flex: 1, backgroundColor: P.bgDeep },
  safe:   { flex: 1 },
  scroll: { flex: 1 },
  container: { padding: 20, paddingBottom: 36, gap: 16 },

  // Header
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  greeting: { fontFamily: FONTS.caption, fontSize: 13, color: P.textMuted },
  greetingName: {
    fontFamily:    FONTS.display,
    fontSize:      26,
    color:         P.text,
    letterSpacing: -0.5,
    marginTop:     2,
  },
  locationRow:   { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 5 },
  terminalBadge: {
    paddingHorizontal: 7,
    paddingVertical:   3,
    borderRadius:      6,
    backgroundColor:   P.bgMid,
    borderWidth:       1,
    borderColor:       P.border,
  },
  terminalText: { fontFamily: FONTS.display, fontSize: 10, color: P.textSub, letterSpacing: 0.5 },
  locationText: { fontFamily: FONTS.caption, fontSize: 12, color: P.textMuted },
  avatar: {
    width:           42,
    height:          42,
    borderRadius:    12,
    backgroundColor: P.text,
    alignItems:      'center',
    justifyContent:  'center',
  },
  avatarText: { fontFamily: FONTS.display, fontSize: 18, color: P.bg },

  divider: { height: 1, backgroundColor: P.border },

  // Step card
  stepCard:      { padding: 0, backgroundColor: P.bg },
  stepCardInner: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 16 },
  ringContainer: { position: 'relative', width: 140, height: 140, flexShrink: 0 },
  ringCenter: {
    position:       'absolute', top: 0, left: 0, right: 0, bottom: 0,
    alignItems:     'center',   justifyContent: 'center',
  },
  stepCount: {
    fontFamily:    FONTS.display,
    fontSize:      24,
    color:         P.text,
    lineHeight:    28,
    letterSpacing: -0.5,
  },
  stepGoal:  { fontFamily: FONTS.caption, fontSize: 11, color: P.textMuted },
  stepLabel: { fontFamily: FONTS.caption, fontSize: 11, color: P.textSub, marginTop: 1 },

  statsCol: { flex: 1, gap: 14 },
  statItem: { gap: 1 },
  statLabel: { fontFamily: FONTS.caption, fontSize: 10, color: P.textMuted, letterSpacing: 0.4, textTransform: 'uppercase' },
  statValueRow: { flexDirection: 'row', alignItems: 'baseline', gap: 4 },
  statValue: { fontFamily: FONTS.display, fontSize: 18, color: P.text, letterSpacing: -0.2 },
  statSub:   { fontFamily: FONTS.caption, fontSize: 11, color: P.textMuted },

  trailRow: {
    flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'center',
    gap: 4, paddingHorizontal: 16, paddingBottom: 14, overflow: 'hidden',
  },

  // Challenge card
  challengeCard: { padding: 0, backgroundColor: P.bg },
  challengeHeader: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start',
    padding: 16, paddingBottom: 12,
  },
  challengeEyebrow: {
    fontFamily:    FONTS.caption,
    fontSize:      10,
    color:         P.textMuted,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
  },
  challengeTitle: {
    fontFamily:    FONTS.display,
    fontSize:      18,
    color:         P.text,
    letterSpacing: -0.2,
    marginTop:     3,
  },
  challengeSub: { fontFamily: FONTS.caption, fontSize: 12, color: P.textSub, marginTop: 2 },
  rewardBadge: {
    flexDirection:   'row',
    alignItems:      'baseline',
    gap:             3,
    borderRadius:    10,
    paddingHorizontal: 10,
    paddingVertical:   6,
    backgroundColor: P.text,
  },
  rewardBadgeText: { fontFamily: FONTS.display, fontSize: 13, color: P.bg },
  rewardBadgeSub:  { fontFamily: FONTS.caption, fontSize: 10, color: 'rgba(255,255,255,0.7)' },

  progressRow: {
    flexDirection: 'row', alignItems: 'center', gap: 10,
    paddingHorizontal: 16, paddingBottom: 14,
  },
  progressBarWrap: {
    flex: 1, height: 4, borderRadius: 2,
    backgroundColor: P.bgMid, overflow: 'hidden',
  },
  progressPct: { fontFamily: FONTS.heading, fontSize: 12, color: P.text, width: 34, textAlign: 'right' },

  // Nearby offers
  sectionHeader: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10,
  },
  sectionTitle: {
    fontFamily:    FONTS.heading,
    fontSize:      17,
    color:         P.text,
    letterSpacing: -0.2,
  },
  seeAll: { fontFamily: FONTS.caption, fontSize: 13, color: P.textSub },
  offersScroll: { overflow: 'visible' },
  offerCard: {
    width:           122,
    borderRadius:    14,
    borderWidth:     1,
    borderColor:     P.border,
    backgroundColor: P.bg,
    padding:         14,
    marginRight:     10,
    ...SHADOW.sm,
  },
  offerIcon:     { alignItems: 'center', marginBottom: 8 },
  offerName:     { fontFamily: FONTS.heading, fontSize: 13, color: P.text, textAlign: 'center' },
  offerSub:      { fontFamily: FONTS.caption, fontSize: 10, color: P.textMuted, textAlign: 'center', marginTop: 2 },
  offerCoinsRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginTop: 8 },
  offerCoins:    { fontFamily: FONTS.heading, fontSize: 12, color: P.textSub },
});
