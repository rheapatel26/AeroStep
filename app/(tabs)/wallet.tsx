import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { P, FONTS, SHADOW } from '../../constants/theme';
import { CoinJarSVG } from '../../components/svg/illustrations';
import { AnimatedCoin, PressableScale, PopInView } from '../../components/animations';

const TXNS = [
  { desc: 'Walked 10,000 steps',      amt: '+100', date: 'Today · 2:14 PM',  pos: true  },
  { desc: 'Redeemed: Starbucks Coffee', amt: '-500', date: 'Yesterday',       pos: false },
  { desc: 'Terminal Challenge Bonus',  amt: '+250', date: 'Yesterday',        pos: true  },
  { desc: 'Referral: Priya joined',   amt: '+500', date: 'Mon, 21 Jun',      pos: true  },
  { desc: "Redeemed: McDonald's",     amt: '-800', date: 'Sun, 20 Jun',      pos: false },
];

export default function WalletScreen() {
  return (
    <View style={styles.root}>
      <SafeAreaView style={styles.safe} edges={['top']}>
        <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>

          {/* ── Balance Hero ── */}
          <PopInView delay={0}>
            <View style={styles.heroCard}>
              <Text style={styles.headerEyebrow}>MY WALLET</Text>

              <View style={styles.jarContainer}>
                <AnimatedCoin delay={300}>
                  <CoinJarSVG size={100} />
                </AnimatedCoin>
              </View>

              <View style={styles.balanceInfo}>
                <Text style={styles.balanceBig}>2,450</Text>
                <Text style={styles.balanceCoinLabel}>AeroCoins</Text>
                <View style={styles.hairline} />
                <Text style={styles.cashValue}>≈ ₹245.00 redeemable value</Text>
              </View>

              <PressableScale>
                <View style={styles.withdrawBtn}>
                  <Text style={styles.withdrawText}>Withdraw to UPI</Text>
                </View>
              </PressableScale>
            </View>
          </PopInView>

          <View style={styles.divider} />

          {/* ── Transactions ── */}
          <View style={styles.txnsSection}>
            <Text style={styles.txnsEyebrow}>RECENT ACTIVITY</Text>
            <Text style={styles.txnsTitle}>Transactions</Text>

            <View style={styles.txnsList}>
              {TXNS.map((t, i) => (
                <PopInView key={i} delay={80 + i * 60}>
                  <View style={styles.txnItem}>
                    <View style={[styles.txnIndicator, { backgroundColor: t.pos ? P.green : P.red }]} />
                    <View style={styles.txnContent}>
                      <Text style={styles.txnDesc}>{t.desc}</Text>
                      <Text style={styles.txnDate}>{t.date}</Text>
                    </View>
                    <Text style={[styles.txnAmt, { color: t.pos ? P.green : P.red }]}>
                      {t.amt} AC
                    </Text>
                  </View>
                </PopInView>
              ))}
            </View>
          </View>

        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root:      { flex: 1, backgroundColor: P.bgDeep },
  safe:      { flex: 1 },
  container: { paddingBottom: 36 },

  // Hero
  heroCard: {
    paddingHorizontal: 24,
    paddingTop:        24,
    paddingBottom:     24,
    backgroundColor:   P.bg,
  },
  headerEyebrow: {
    fontFamily:    FONTS.caption,
    fontSize:      10,
    color:         P.textMuted,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
  },
  jarContainer: { alignItems: 'center', marginTop: 20, marginBottom: 4 },
  balanceInfo:  { alignItems: 'center', marginTop: 8 },
  balanceBig: {
    fontFamily:    FONTS.display,
    fontSize:      52,
    color:         P.text,
    lineHeight:    56,
    letterSpacing: -1,
  },
  balanceCoinLabel: {
    fontFamily: FONTS.caption,
    fontSize:   14,
    color:      P.textSub,
    marginTop:  4,
  },
  hairline: {
    width:           40,
    height:          1,
    backgroundColor: P.border,
    marginVertical:  12,
  },
  cashValue: {
    fontFamily: FONTS.caption,
    fontSize:   13,
    color:      P.textMuted,
  },
  withdrawBtn: {
    borderRadius:    14,
    paddingVertical: 16,
    backgroundColor: P.text,
    alignItems:      'center',
    marginTop:       22,
  },
  withdrawText: {
    fontFamily:    FONTS.display,
    fontSize:      16,
    color:         P.bg,
    letterSpacing: -0.2,
  },

  divider: { height: 1, backgroundColor: P.border },

  // Transactions
  txnsSection: { padding: 20 },
  txnsEyebrow: {
    fontFamily:    FONTS.caption,
    fontSize:      10,
    color:         P.textMuted,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    marginBottom:  4,
  },
  txnsTitle: {
    fontFamily:    FONTS.display,
    fontSize:      22,
    color:         P.text,
    letterSpacing: -0.3,
    marginBottom:  14,
  },
  txnsList: { gap: 8 },
  txnItem: {
    flexDirection:   'row',
    alignItems:      'center',
    borderRadius:    12,
    borderWidth:     1,
    borderColor:     P.border,
    backgroundColor: P.bg,
    overflow:        'hidden',
    ...SHADOW.sm,
  },
  txnIndicator: {
    width:       3,
    alignSelf:   'stretch',
    borderRadius: 2,
    marginVertical: 10,
    marginLeft:   12,
  },
  txnContent: { flex: 1, paddingVertical: 12, paddingHorizontal: 12 },
  txnDesc:    { fontFamily: FONTS.body,    fontSize: 13, color: P.text },
  txnDate:    { fontFamily: FONTS.caption, fontSize: 11, color: P.textMuted, marginTop: 2 },
  txnAmt: {
    fontFamily:    FONTS.display,
    fontSize:      14,
    letterSpacing: -0.2,
    paddingRight:  14,
  },
});
