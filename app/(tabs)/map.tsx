import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Platform,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MapView, { Marker, Circle } from 'react-native-maps';
import * as Location from 'expo-location';
import { useTheme } from '../../constants/ThemeContext';
import { FONTS } from '../../constants/theme';
import { GiftIcon, CoffeeIcon, WifiIcon, BriefcaseIcon } from '../../components/svg/illustrations';

// ── Nearby Spot Types ──────────────────────────────────────────
type SpotCategory = 'lounge' | 'cafe' | 'wifi' | 'retail';

interface RedemptionSpot {
  id: string;
  name: string;
  category: SpotCategory;
  coins: number;
  lat: number;
  lng: number;
  terminal?: string;
}

// Demo data — offset from user position in degrees (~50–300m)
const SPOTS_OFFSETS: Omit<RedemptionSpot, 'lat' | 'lng'>[] = [
  { id: '1', name: 'Plaza Premium Lounge', category: 'lounge', coins: 2000, terminal: 'T2' },
  { id: '2', name: 'Starbucks',            category: 'cafe',   coins: 667,  terminal: 'T2' },
  { id: '3', name: 'AeroWifi Zone',        category: 'wifi',   coins: 400,  terminal: 'T1' },
  { id: '4', name: 'Duty Free',            category: 'retail', coins: 1333, terminal: 'T2' },
];

const SPOT_OFFSETS_LATLON = [
  { dlat:  0.0007, dlng:  0.0012 },
  { dlat: -0.0005, dlng:  0.0018 },
  { dlat:  0.0012, dlng: -0.0008 },
  { dlat: -0.0010, dlng: -0.0015 },
];

const CATEGORY_ICON: Record<SpotCategory, React.ComponentType<{ size?: number; stroke?: string }>> = {
  lounge: BriefcaseIcon,
  cafe:   CoffeeIcon,
  wifi:   WifiIcon,
  retail: GiftIcon,
};

// ── Map style: clean minimal dark ─────────────────────────────
const DARK_MAP_STYLE = [
  { elementType: 'geometry',           stylers: [{ color: '#1a1a1c' }] },
  { elementType: 'labels.text.fill',   stylers: [{ color: '#8a8a8e' }] },
  { elementType: 'labels.text.stroke', stylers: [{ color: '#0a0a0b' }] },
  { featureType: 'road',           elementType: 'geometry',         stylers: [{ color: '#2c2c2e' }] },
  { featureType: 'road.highway',   elementType: 'geometry',         stylers: [{ color: '#3a3a3c' }] },
  { featureType: 'water',          elementType: 'geometry',         stylers: [{ color: '#0a0a0b' }] },
  { featureType: 'poi',            elementType: 'geometry',         stylers: [{ color: '#1e1e20' }] },
  { featureType: 'poi',            elementType: 'labels.text.fill', stylers: [{ color: '#5a5a5e' }] },
  { featureType: 'transit',        elementType: 'geometry',         stylers: [{ color: '#1e1e20' }] },
  { featureType: 'administrative', elementType: 'geometry',         stylers: [{ color: '#2c2c2e' }] },
];

const LIGHT_MAP_STYLE = [
  { featureType: 'poi',     elementType: 'labels', stylers: [{ visibility: 'off' }] },
  { featureType: 'transit', elementType: 'labels', stylers: [{ visibility: 'off' }] },
];

// ── Component ──────────────────────────────────────────────────
export default function MapScreen() {
  const { theme: T, isDark } = useTheme();
  const s = makeStyles(T);

  const mapRef = useRef<MapView>(null);
  const [location, setLocation]     = useState<Location.LocationObject | null>(null);
  const [spots, setSpots]           = useState<RedemptionSpot[]>([]);
  const [selectedSpot, setSelected] = useState<RedemptionSpot | null>(null);
  const [permDenied, setPermDenied] = useState(false);
  const [loading, setLoading]       = useState(true);
  const [redeeming, setRedeeming]   = useState(false);

  // Request location and subscribe to live updates
  useEffect(() => {
    let sub: Location.LocationSubscription | null = null;

    (async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setPermDenied(true);
        setLoading(false);
        return;
      }

      // Initial position
      const current = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });
      setLocation(current);
      buildSpots(current.coords.latitude, current.coords.longitude);
      setLoading(false);

      // Live subscription — updates every 5m walked
      sub = await Location.watchPositionAsync(
        {
          accuracy: Location.Accuracy.Balanced,
          distanceInterval: 5, // metres
        },
        (loc) => {
          setLocation(loc);
        },
      );
    })();

    return () => { sub?.remove(); };
  }, []);

  function buildSpots(lat: number, lng: number) {
    const built: RedemptionSpot[] = SPOTS_OFFSETS.map((sp, i) => ({
      ...sp,
      lat: lat + SPOT_OFFSETS_LATLON[i].dlat,
      lng: lng + SPOT_OFFSETS_LATLON[i].dlng,
    }));
    setSpots(built);
  }

  function centreOnUser() {
    if (!location) return;
    mapRef.current?.animateToRegion(
      {
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
        latitudeDelta:  0.006,
        longitudeDelta: 0.006,
      },
      600,
    );
  }

  const handleRedeem = async (spot: RedemptionSpot) => {
    Alert.alert(
      'Confirm Redemption',
      `Redeem ${spot.name} for ${spot.coins} coins?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Redeem', 
          style: 'default',
          onPress: async () => {
            setRedeeming(true);
            try {
              const response = await fetch('http://192.168.0.92:3000/api/redeem', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  productId: spot.name,
                  coinsToDeduct: spot.coins,
                  userEmail: 'rhea@example.com'
                })
              });

              const data = await response.json();
              if (data.success) {
                Alert.alert('Success!', `Voucher code: ${data.voucher.voucherCode}\nCheck your email.`);
                setSelected(null);
              } else {
                Alert.alert('Error', data.error || 'Redemption failed');
              }
            } catch (error) {
              console.error(error);
              Alert.alert('Error', 'Could not connect to backend.');
            } finally {
              setRedeeming(false);
            }
          }
        }
      ]
    );
  };

  if (loading) {
    return (
      <View style={[s.root, { justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator color={T.gold} />
        <Text style={[s.loadingLabel, { color: T.textSub }]}>Acquiring GPS…</Text>
      </View>
    );
  }

  if (permDenied) {
    return (
      <View style={[s.root, { justifyContent: 'center', alignItems: 'center', padding: 40 }]}>
        <Text style={[s.permTitle, { color: T.text }]}>Location Access Needed</Text>
        <Text style={[s.permSub, { color: T.textSub }]}>
          AeroStep needs location access to track your walks and highlight nearby redemption spots.
        </Text>
      </View>
    );
  }

  const region = location
    ? {
        latitude:       location.coords.latitude,
        longitude:      location.coords.longitude,
        latitudeDelta:  0.006,
        longitudeDelta: 0.006,
      }
    : undefined;

  return (
    <View style={s.root}>
      <MapView
        ref={mapRef}
        style={StyleSheet.absoluteFill}
        customMapStyle={Platform.OS === 'android' ? (isDark ? DARK_MAP_STYLE : LIGHT_MAP_STYLE) : undefined}
        initialRegion={region}
        showsUserLocation
        showsMyLocationButton={false}
        showsCompass={false}
        rotateEnabled={false}
      >
        {/* Walk radius ring */}
        {location && (
          <Circle
            center={{ latitude: location.coords.latitude, longitude: location.coords.longitude }}
            radius={150}
            fillColor="rgba(201,168,118,0.06)"
            strokeColor="rgba(201,168,118,0.25)"
            strokeWidth={1}
          />
        )}

        {/* Redemption spot markers */}
        {spots.map((spot) => {
          const IconComp = CATEGORY_ICON[spot.category];
          const isSelected = selectedSpot?.id === spot.id;
          return (
            <Marker
              key={spot.id}
              coordinate={{ latitude: spot.lat, longitude: spot.lng }}
              onPress={() => setSelected(isSelected ? null : spot)}
              anchor={{ x: 0.5, y: 0.5 }}
            >
              <View style={[
                s.markerOuter,
                {
                  backgroundColor: isSelected ? T.gold : T.bg3,
                  borderColor:     isSelected ? T.gold : T.borderHi,
                  transform:       [{ scale: isSelected ? 1.15 : 1 }],
                },
              ]}>
                <IconComp size={16} stroke={isSelected ? T.bg0 : T.gold} />
              </View>
            </Marker>
          );
        })}
      </MapView>

      {/* ── Top HUD ── */}
      <SafeAreaView style={s.hud} pointerEvents="box-none">
        <View style={[s.hudPill, { backgroundColor: isDark ? 'rgba(10,10,11,0.88)' : 'rgba(255,255,255,0.92)', borderColor: T.border }]}>
          <View style={[s.liveIndicator, { backgroundColor: T.green }]} />
          <Text style={[s.hudLabel, { color: T.text }]}>Live GPS</Text>
          {location && (
            <Text style={[s.hudSub, { color: T.textSub }]}>
              {location.coords.accuracy ? `±${Math.round(location.coords.accuracy)}m` : ''}
            </Text>
          )}
        </View>
      </SafeAreaView>

      {/* ── My Location FAB ── */}
      <TouchableOpacity style={[s.fab, { backgroundColor: isDark ? T.bg3 : '#fff', borderColor: T.border }]} onPress={centreOnUser}>
        <Text style={[s.fabIcon, { color: T.gold }]}>⊙</Text>
      </TouchableOpacity>

      {/* ── Spot Detail Card ── */}
      {selectedSpot && (
        <View style={[s.detailCard, { backgroundColor: isDark ? 'rgba(10,10,11,0.94)' : 'rgba(255,255,255,0.96)', borderColor: T.borderHi }]}>
          <View style={s.detailHeader}>
            <View style={[s.detailIcon, { backgroundColor: T.goldDim }]}>
              {React.createElement(CATEGORY_ICON[selectedSpot.category], { size: 20, stroke: T.gold })}
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[s.detailName, { color: T.text }]}>{selectedSpot.name}</Text>
              {selectedSpot.terminal && (
                <Text style={[s.detailSub, { color: T.textSub }]}>Terminal {selectedSpot.terminal}</Text>
              )}
            </View>
            <TouchableOpacity onPress={() => setSelected(null)}>
              <Text style={[s.detailClose, { color: T.textDim }]}>✕</Text>
            </TouchableOpacity>
          </View>
          <View style={[s.detailDivider, { backgroundColor: T.border }]} />
          <View style={s.detailFooter}>
            <Text style={[s.detailCoins, { color: T.gold }]}>{selectedSpot.coins.toLocaleString()} coins</Text>
            <TouchableOpacity 
              style={[s.detailBtn, { backgroundColor: T.text }]}
              onPress={() => handleRedeem(selectedSpot)}
              disabled={redeeming}
            >
              {redeeming ? (
                <ActivityIndicator size="small" color={T.bg0} />
              ) : (
                <Text style={[s.detailBtnLabel, { color: T.bg0 }]}>Redeem via Plum  →</Text>
              )}
            </TouchableOpacity>
          </View>
        </View>
      )}

      {/* ── Spots legend strip ── */}
      {!selectedSpot && (
        <View style={s.legend} pointerEvents="none">
          <View style={[s.legendPill, { backgroundColor: isDark ? 'rgba(10,10,11,0.88)' : 'rgba(255,255,255,0.92)', borderColor: T.border }]}>
            <Text style={[s.legendText, { color: T.textSub }]}>
              {spots.length} redemption spots nearby
            </Text>
          </View>
        </View>
      )}
    </View>
  );
}

const makeStyles = (T: any) =>
  StyleSheet.create({
    root: { flex: 1, backgroundColor: T.bg0 },

    // HUD
    hud: { position: 'absolute', top: 0, left: 0, right: 0, alignItems: 'center', paddingTop: 8 },
    hudPill: {
      flexDirection: 'row', alignItems: 'center', gap: 8,
      paddingHorizontal: 16, paddingVertical: 10,
      borderRadius: 100, borderWidth: 1,
    },
    liveIndicator: { width: 7, height: 7, borderRadius: 4 },
    hudLabel: { fontFamily: FONTS.body, fontSize: 13, letterSpacing: -0.1 },
    hudSub:   { fontFamily: FONTS.caption, fontSize: 11 },

    // FAB
    fab: {
      position: 'absolute', bottom: 160, right: 20,
      width: 48, height: 48, borderRadius: 24,
      alignItems: 'center', justifyContent: 'center',
      borderWidth: 1, shadowColor: '#000', shadowOpacity: 0.25,
      shadowRadius: 8, shadowOffset: { width: 0, height: 4 },
      elevation: 4,
    },
    fabIcon: { fontSize: 22 },

    // Spot marker
    markerOuter: {
      width: 40, height: 40, borderRadius: 20,
      alignItems: 'center', justifyContent: 'center',
      borderWidth: 1.5,
      shadowColor: '#C9A876', shadowOpacity: 0.4,
      shadowRadius: 6, shadowOffset: { width: 0, height: 2 },
      elevation: 4,
    },

    // Detail card
    detailCard: {
      position: 'absolute', bottom: 100, left: 16, right: 16,
      borderRadius: 24, borderWidth: 1,
      shadowColor: '#000', shadowOpacity: 0.3,
      shadowRadius: 20, shadowOffset: { width: 0, height: 8 },
      elevation: 8,
    },
    detailHeader: {
      flexDirection: 'row', alignItems: 'center', gap: 14,
      padding: 18,
    },
    detailIcon: {
      width: 48, height: 48, borderRadius: 14,
      alignItems: 'center', justifyContent: 'center',
    },
    detailName: { fontFamily: FONTS.heading, fontSize: 16, letterSpacing: -0.2 },
    detailSub:  { fontFamily: FONTS.caption, fontSize: 12, marginTop: 2 },
    detailClose: { fontFamily: FONTS.body, fontSize: 16, padding: 4 },
    detailDivider: { height: 1, marginHorizontal: 18 },
    detailFooter: {
      flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
      padding: 18,
    },
    detailCoins: { fontFamily: FONTS.display, fontSize: 20, letterSpacing: -0.5 },
    detailBtn: { borderRadius: 50, paddingHorizontal: 20, paddingVertical: 12 },
    detailBtnLabel: { fontFamily: FONTS.heading, fontSize: 14 },

    // Legend
    legend: { position: 'absolute', bottom: 100, left: 0, right: 0, alignItems: 'center' },
    legendPill: {
      paddingHorizontal: 16, paddingVertical: 10,
      borderRadius: 100, borderWidth: 1,
    },
    legendText: { fontFamily: FONTS.caption, fontSize: 12, letterSpacing: 0.1 },

    // States
    loadingLabel: { fontFamily: FONTS.caption, fontSize: 13, marginTop: 12 },
    permTitle: { fontFamily: FONTS.heading, fontSize: 20, textAlign: 'center', marginBottom: 12 },
    permSub:   { fontFamily: FONTS.body, fontSize: 14, textAlign: 'center', lineHeight: 22 },
  });
