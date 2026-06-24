import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { P, FONTS, SHADOW } from '../../constants/theme';
import {
  CoffeeSVG,
  BurgerSVG,
  GiftSVG,
  BoardingPassSVG,
  WifiSVG,
  CoinSVG,
} from '../../components/svg/illustrations';
import { PopInView, PressableScale } from '../../components/animations';

const TABS = ['All', 'Food', 'Shopping', 'Lounge', 'Travel'];
const REWARDS = [
  { icon: <CoffeeSVG size={36} />,      brand: 'Starbucks',    item: 'Any Beverage',  coins: 500  },
  { icon: <BurgerSVG size={36} />,      brand: "McDonald's",   item: 'Meal Combo',    coins: 800  },
  { icon: <GiftSVG size={36} />,        brand: 'Duty Free',    item: 'Gift Voucher',  coins: 1500 },
  { icon: <BoardingPassSVG size={36}/>, brand: 'IndiGo',       item: 'Lounge Access', coins: 2000 },
  { icon: <WifiSVG size={36} />,        brand: 'AeroWifi',     item: '1 Hr Premium',  coins: 400  },
  { icon: <CoffeeSVG size={36} />,      brand: 'Costa Coffee', item: 'Large Latte',   coins: 420  },
];

export default function RewardsScreen() {
  const [activeTab, setActiveTab] = useState('All');

  return (
    <View style={styles.root}>
      <SafeAreaView style={styles.safe} edges={['top']}>

        {/* ── Header ── */}
        <View style={styles.header}>
          <View>
            <Text style={styles.headerEyebrow}>REWARDS STORE</Text>
            <Text style={styles.headerTitle}>Your Perks</Text>
          </View>
          <View style={styles.balanceBadge}>
            <Text style={styles.balanceText}>2,450 AC</Text>
          </View>
        </View>

        <View style={styles.divider} />

        {/* ── Filter tabs ── */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.tabsContainer}
        >
          {TABS.map((t) => {
            const active = activeTab === t;
            return (
              <TouchableOpacity
                key={t}
                onPress={() => setActiveTab(t)}
                style={[styles.tabPill, active && styles.tabActive]}
              >
                <Text style={[styles.tabText, active && styles.tabTextActive]}>{t}</Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* ── Grid ── */}
        <ScrollView contentContainerStyle={styles.grid} showsVerticalScrollIndicator={false}>
          {REWARDS.map((r, i) => (
            <PopInView key={i} delay={i * 60} style={{ width: '48%' }}>
              <View style={styles.rewardCard}>
                <View style={styles.rewardIcon}>{r.icon}</View>
                <Text style={styles.rewardBrand}>{r.brand}</Text>
                <Text style={styles.rewardItem}>{r.item}</Text>
                <Text style={styles.rewardPrice}>{r.coins} AC</Text>
                <PressableScale style={{ width: '100%' }}>
                  <View style={styles.redeemBtn}>
                    <Text style={styles.redeemText}>Redeem</Text>
                  </View>
                </PressableScale>
              </View>
            </PopInView>
          ))}
        </ScrollView>

      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: P.bgDeep },
  safe: { flex: 1 },

  header: {
    flexDirection:  'row',
    justifyContent: 'space-between',
    alignItems:     'center',
    paddingHorizontal: 20,
    paddingTop:        16,
    paddingBottom:     14,
    backgroundColor: P.bg,
  },
  headerEyebrow: {
    fontFamily:    FONTS.caption,
    fontSize:      10,
    color:         P.textMuted,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
  },
  headerTitle: {
    fontFamily:    FONTS.display,
    fontSize:      24,
    color:         P.text,
    letterSpacing: -0.4,
    marginTop:     2,
  },
  balanceBadge: {
    paddingHorizontal: 12,
    paddingVertical:   8,
    borderRadius:      10,
    backgroundColor:   P.bgMid,
    borderWidth:       1,
    borderColor:       P.border,
  },
  balanceText: {
    fontFamily:    FONTS.display,
    fontSize:      14,
    color:         P.text,
    letterSpacing: -0.2,
  },

  divider: { height: 1, backgroundColor: P.border },

  tabsContainer: { paddingHorizontal: 20, paddingVertical: 12, gap: 8 },
  tabPill: {
    paddingHorizontal: 14,
    paddingVertical:   7,
    borderRadius:      20,
    borderWidth:       1,
    borderColor:       P.border,
    backgroundColor:   P.bg,
  },
  tabActive:     { backgroundColor: P.text, borderColor: P.text },
  tabText:       { fontFamily: FONTS.body, fontSize: 13, color: P.textSub },
  tabTextActive: { color: P.bg },

  grid: {
    flexDirection:  'row',
    flexWrap:       'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop:        4,
    paddingBottom:     36,
    gap:               12,
  },

  rewardCard: {
    borderRadius:    14,
    borderWidth:     1,
    borderColor:     P.border,
    backgroundColor: P.bg,
    padding:         14,
    alignItems:      'center',
    ...SHADOW.sm,
  },
  rewardIcon:  { marginBottom: 10 },
  rewardBrand: {
    fontFamily: FONTS.heading,
    fontSize:   13,
    color:      P.text,
    textAlign:  'center',
  },
  rewardItem: {
    fontFamily: FONTS.caption,
    fontSize:   11,
    color:      P.textMuted,
    textAlign:  'center',
    marginTop:  2,
  },
  rewardPrice: {
    fontFamily:    FONTS.display,
    fontSize:      14,
    color:         P.text,
    letterSpacing: -0.2,
    marginVertical: 8,
  },
  redeemBtn: {
    borderRadius:    10,
    paddingVertical: 9,
    backgroundColor: P.text,
    alignItems:      'center',
    width:           '100%',
  },
  redeemText: {
    fontFamily:    FONTS.heading,
    fontSize:      13,
    color:         P.bg,
    letterSpacing: 0.1,
  },
});
