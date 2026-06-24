import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../../constants/ThemeContext';
import { FONTS } from '../../constants/theme';
import {
  UPIIcon,
  BriefcaseIcon,
  CoffeeIcon,
  GiftIcon,
  WifiIcon,
  ChevronRightIcon,
  ArrowUpRightIcon,
  ArrowDownLeftIcon,
} from '../../components/svg/illustrations';
import {
  BreathingGlow,
  PopIn,
  PressScale,
} from '../../components/animations';

const COIN_BALANCE = 2450;

const REDEMPTIONS = [
  { Icon: UPIIcon,       name: 'Withdraw to UPI',     sub: '₹245.00 available',         primary: true },
  { Icon: BriefcaseIcon, name: 'Duty Free Voucher',   sub: 'Min. 1,500 coins',          },
  { Icon: CoffeeIcon,    name: 'Plaza Premium Lounge', sub: '2,000 coins · Single entry', },
  { Icon: GiftIcon,      name: 'IndiGo Miles',        sub: '500 coins = 100 miles',      },
  { Icon: WifiIcon,      name: 'AeroWifi Premium',    sub: '400 coins · 1 hour',         },
];

const TXNS = [
  { Icon: ArrowUpRightIcon,  desc: 'Walked 8,000 steps',       amt: '+100', date: 'Today',     pos: true  },
  { Icon: ArrowDownLeftIcon, desc: 'Redeemed: Lounge Access',  amt: '−2,000', date: 'Yesterday', pos: false },
  { Icon: ArrowUpRightIcon,  desc: 'Terminal Challenge Bonus',  amt: '+250', date: 'Yesterday', pos: true  },
  { Icon: ArrowUpRightIcon,  desc: 'Referral: Priya K.',       amt: '+500', date: 'Mon, 21 Jun', pos: true },
];

export default function WalletScreen() {
  const { theme: T } = useTheme();
  const s = makeStyles(T);

  return (
    <View style={s.root}>
      <ScrollView
        style={s.scroll}
        contentContainerStyle={s.container}
        showsVerticalScrollIndicator={false}
      >
        {/* ── Hero coin balance ── */}
        <View style={s.heroSection}>
          <BreathingGlow duration={4000}>
            <View style={[s.heroGlow, { backgroundColor: T.goldGlow }]} />
          </BreathingGlow>

          <PopIn delay={0} style={{ alignItems: 'center' }}>
            <Text style={s.eyebrow}>AeroCoins Balance</Text>
            <Text style={[s.heroNumeral, { color: T.text }]}>
              {COIN_BALANCE.toLocaleString()}
            </Text>
            <Text style={s.heroSub}>AERCOINS</Text>
          </PopIn>

          <PopIn delay={100} style={s.heroStatsRow}>
            {[
              { val: '₹245', lbl: 'Cash Value' },
              { val: '2×',   lbl: 'Multiplier' },
              { val: 'Gold', lbl: 'Tier'        },
            ].map((stat, i) => (
              <View key={i} style={s.heroStat}>
                <Text style={[s.statVal, { color: i === 2 ? T.gold : T.text }]}>{stat.val}</Text>
                <Text style={s.statLbl}>{stat.lbl}</Text>
              </View>
            ))}
          </PopIn>
        </View>

        {/* ── Redemptions ── */}
        <PopIn delay={180}>
          <Text style={[s.eyebrow, s.sectionLabel]}>Redemptions</Text>
        </PopIn>
        
        <View style={s.redemptionsWrap}>
          {REDEMPTIONS.map((item, i) => {
            const isFirst = i === 0;
            const isLast  = i === REDEMPTIONS.length - 1;
            const isMid   = !isFirst && !isLast;

            return (
              <PopIn key={i} delay={220 + i * 50}>
                <PressScale>
                  <View style={[
                    s.redemptionRow,
                    isFirst ? s.redemptionFirst : isLast ? s.redemptionLast : s.redemptionMid,
                    { backgroundColor: isFirst ? T.bg3 : T.bg3, borderColor: isFirst ? T.borderHi : T.border },
                    isFirst && { borderWidth: 1 }
                  ]}>
                    <View style={[s.redemptionIcon, { backgroundColor: isFirst ? T.goldDim : T.bg4 }]}>
                      <item.Icon size={20} stroke={isFirst ? T.gold : T.textSub} />
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={[s.redemptionName, { color: T.text }]}>{item.name}</Text>
                      <Text style={[s.redemptionSub, { color: T.textDim }]}>{item.sub}</Text>
                    </View>
                    <ChevronRightIcon size={16} stroke={isFirst ? T.gold : T.textDim} />
                  </View>
                </PressScale>
              </PopIn>
            );
          })}
        </View>

        {/* ── UPI Withdraw CTA ── */}
        <PopIn delay={500} style={s.ctaWrap}>
          <PressScale>
            <View style={[s.ctaBtn, { backgroundColor: T.text }]}>
              <Text style={[s.ctaLabel, { color: T.bg0 }]}>
                Withdraw to UPI  ·  ₹245.00
              </Text>
            </View>
          </PressScale>
        </PopIn>

        {/* ── Recent transactions ── */}
        <PopIn delay={580}>
          <Text style={[s.eyebrow, s.sectionLabel, { marginTop: 28 }]}>Recent Activity</Text>
        </PopIn>

        <View style={s.txnWrap}>
          {TXNS.map((txn, i) => (
            <PopIn key={i} delay={620 + i * 50}>
              <View style={[s.txnRow, { borderBottomColor: T.border }]}>
                <View style={[s.txnIcon, { backgroundColor: txn.pos ? `${T.green}18` : `${T.red}18` }]}>
                  <txn.Icon size={18} stroke={txn.pos ? T.green : T.red} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={[s.txnDesc, { color: T.text }]}>{txn.desc}</Text>
                  <Text style={[s.txnDate, { color: T.textDim }]}>{txn.date}</Text>
                </View>
                <Text style={[s.txnAmt, { color: txn.pos ? T.green : T.red }]}>{txn.amt}</Text>
              </View>
            </PopIn>
          ))}
        </View>

        <View style={{ height: 24 }} />
      </ScrollView>
    </View>
  );
}

const makeStyles = (T: ReturnType<typeof useTheme>['theme']) =>
  StyleSheet.create({
    root:   { flex: 1, backgroundColor: T.bg1 },
    scroll: { flex: 1 },
    container: { paddingTop: 8, paddingHorizontal: 20 },

    eyebrow: {
      fontFamily:    FONTS.caption,
      fontStyle:     'italic',
      fontSize:      13,
      color:         T.textSub,
      letterSpacing: 0.1,
    },
    sectionLabel: {
      marginBottom: 10,
      marginTop:    16,
    },

    // Hero section
    heroSection: {
      alignItems: 'center',
      paddingVertical: 24,
    },
    heroGlow: {
      position: 'absolute',
      width: 260, height: 260,
      borderRadius: 130,
      top: -40,
    },
    heroNumeral: {
      fontFamily: FONTS.display,
      fontSize: 64,
      letterSpacing: -2,
      marginVertical: 4,
    },
    heroSub: {
      fontFamily: FONTS.caption,
      fontSize: 12,
      color: T.textSub,
      letterSpacing: 1.2,
    },
    heroStatsRow: {
      flexDirection: 'row',
      gap: 24,
      marginTop: 20,
    },
    heroStat: {
      alignItems: 'center',
    },
    statVal: {
      fontFamily: FONTS.heading,
      fontSize: 16,
      letterSpacing: -0.2,
    },
    statLbl: {
      fontFamily: FONTS.caption,
      fontSize: 10,
      color: T.textDim,
      letterSpacing: 0.6,
      marginTop: 2,
    },

    // Redemptions
    redemptionsWrap: {
      gap: 2,
    },
    redemptionRow: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: 16,
      gap: 14,
    },
    redemptionFirst: { borderRadius: 20 },
    redemptionMid:   { borderBottomWidth: 1, borderBottomColor: T.border },
    redemptionLast:  { borderBottomLeftRadius: 16, borderBottomRightRadius: 16 },
    redemptionIcon: {
      width: 44, height: 44,
      borderRadius: 12,
      alignItems: 'center', justifyContent: 'center',
    },
    redemptionName: {
      fontFamily: FONTS.body,
      fontSize: 14,
      letterSpacing: -0.1,
    },
    redemptionSub: {
      fontFamily: FONTS.caption,
      fontSize: 12,
      marginTop: 2,
    },

    // CTA
    ctaWrap: { marginTop: 24 },
    ctaBtn: {
      borderRadius: 50,
      paddingVertical: 17,
      alignItems: 'center',
    },
    ctaLabel: {
      fontFamily: FONTS.heading,
      fontSize: 16,
      letterSpacing: -0.2,
    },

    // Transactions
    txnWrap: {
      gap: 8,
    },
    txnRow: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: 12,
      borderBottomWidth: 1,
      gap: 12,
    },
    txnIcon: {
      width: 36, height: 36,
      borderRadius: 10,
      alignItems: 'center', justifyContent: 'center',
    },
    txnDesc: {
      fontFamily: FONTS.body,
      fontSize: 13,
      letterSpacing: -0.1,
    },
    txnDate: {
      fontFamily: FONTS.caption,
      fontSize: 11,
      marginTop: 2,
    },
    txnAmt: {
      fontFamily: FONTS.heading,
      fontSize: 14,
      letterSpacing: -0.2,
    },
  });
