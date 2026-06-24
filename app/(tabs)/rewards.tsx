import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { useTheme } from '../../constants/ThemeContext';
import { FONTS } from '../../constants/theme';
import {
  CoffeeIcon,
  BriefcaseIcon,
  WifiIcon,
  GiftIcon,
  PlaneIcon,
  ChevronRightIcon,
} from '../../components/svg/illustrations';
import { PopIn, PressScale } from '../../components/animations';

const TABS = ['All', 'Lounge', 'Dining', 'Shopping', 'Travel'];

const REWARDS = [
  { Icon: CoffeeIcon,    name: 'Plaza Premium Lounge',  sub: 'Single-visit access',   coins: 2000, avail: true  },
  { Icon: GiftIcon,      name: 'Duty Free Voucher',     sub: '₹500 off any purchase', coins: 1500, avail: true  },
  { Icon: WifiIcon,      name: 'AeroWifi Premium',      sub: '1-hour high speed',      coins: 400,  avail: true  },
  { Icon: PlaneIcon,     name: 'IndiGo Miles Transfer', sub: '100 miles per 500 AC',  coins: 500,  avail: true  },
  { Icon: BriefcaseIcon, name: 'Business Class Upgrade',sub: 'Partner offer',          coins: 8000, avail: false },
];

export default function RewardsScreen() {
  const { theme: T } = useTheme();
  const s = makeStyles(T);
  const [activeTab, setActiveTab] = useState('All');

  return (
    <View style={s.root}>
      {/* Header */}
      <View style={s.header}>
        <Text style={s.eyebrow}>Rewards Store</Text>
        <View style={s.headerRow}>
          <Text style={[s.title, { color: T.text }]}>Your Perks</Text>
          <View style={[s.balancePill, { backgroundColor: T.bg3, borderColor: T.border }]}>
            <Text style={[s.balanceText, { color: T.gold }]}>2,450 AC</Text>
          </View>
        </View>

        {/* Horizontal tabs */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={s.tabScroll}
        >
          {TABS.map((tab) => {
            const active = activeTab === tab;
            return (
              <TouchableOpacity
                key={tab}
                onPress={() => setActiveTab(tab)}
                style={[
                  s.tab,
                  {
                    backgroundColor: active ? T.goldDim : 'transparent',
                    borderColor:     active ? T.borderHi : T.border,
                  }
                ]}
              >
                <Text style={[
                  s.tabText,
                  { color: active ? T.gold : T.textSub, fontFamily: active ? FONTS.heading : FONTS.caption }
                ]}>
                  {tab}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* Rewards List */}
      <ScrollView
        style={s.scroll}
        contentContainerStyle={s.container}
        showsVerticalScrollIndicator={false}
      >
        {REWARDS.map((item, i) => (
          <PopIn key={i} delay={i * 60}>
            <PressScale disabled={!item.avail}>
              <View style={[
                s.rewardCard,
                { backgroundColor: T.bg3, borderColor: T.border },
                !item.avail && { opacity: 0.45 }
              ]}>
                <View style={[s.iconWrap, { backgroundColor: T.bg4, borderColor: T.border }]}>
                  <item.Icon size={20} stroke={item.avail ? T.textSub : T.textDim} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={[s.itemName, { color: T.text }]}>{item.name}</Text>
                  <Text style={[s.itemSub, { color: T.textDim }]}>{item.sub}</Text>
                </View>
                <View style={{ alignItems: 'flex-end', marginRight: 8 }}>
                  <Text style={[s.itemCoins, { color: item.avail ? T.gold : T.textDim }]}>
                    {item.coins.toLocaleString()}
                  </Text>
                  <Text style={[s.itemCoinsLbl, { color: T.textDim }]}>coins</Text>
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
    root: { flex: 1, backgroundColor: T.bg1 },
    
    header: {
      paddingHorizontal: 20,
      paddingTop: 16,
      paddingBottom: 12,
      borderBottomWidth: 1,
      borderBottomColor: T.border,
    },
    eyebrow: {
      fontFamily:    FONTS.caption,
      fontStyle:     'italic',
      fontSize:      13,
      color:         T.textSub,
      letterSpacing: 0.1,
    },
    headerRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: 4,
      marginBottom: 16,
    },
    title: {
      fontFamily: FONTS.display,
      fontSize: 28,
      letterSpacing: -0.5,
    },
    balancePill: {
      borderRadius: 12,
      borderWidth: 1,
      paddingHorizontal: 12,
      paddingVertical: 6,
    },
    balanceText: {
      fontFamily: FONTS.heading,
      fontSize: 13,
      letterSpacing: -0.2,
    },

    tabScroll: {
      gap: 8,
      paddingRight: 20,
    },
    tab: {
      paddingHorizontal: 14,
      paddingVertical: 7,
      borderRadius: 50,
      borderWidth: 1,
    },
    tabText: {
      fontSize: 13,
      letterSpacing: 0.2,
    },

    scroll: { flex: 1 },
    container: {
      paddingTop: 16,
      paddingHorizontal: 20,
      gap: 12,
    },

    rewardCard: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: 16,
      borderRadius: 18,
      borderWidth: 1,
      gap: 14,
    },
    iconWrap: {
      width: 46, height: 46,
      borderRadius: 14,
      borderWidth: 1,
      alignItems: 'center', justifyContent: 'center',
    },
    itemName: {
      fontFamily: FONTS.body,
      fontSize: 14,
      letterSpacing: -0.1,
    },
    itemSub: {
      fontFamily: FONTS.caption,
      fontSize: 12,
      marginTop: 2,
    },
    itemCoins: {
      fontFamily: FONTS.display,
      fontSize: 14,
      letterSpacing: -0.2,
    },
    itemCoinsLbl: {
      fontFamily: FONTS.caption,
      fontSize: 10,
      marginTop: 1,
    },
  });
