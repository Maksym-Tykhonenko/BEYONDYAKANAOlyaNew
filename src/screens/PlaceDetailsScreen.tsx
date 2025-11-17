import React, { useMemo, useState } from 'react';
import {
  View, Text, StyleSheet, ImageBackground, SafeAreaView,
  TouchableOpacity, Image, Share, Platform
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/RootNavigator';
import { useFavorites } from '../context/FavoritesContext';
import MapView, { Marker, Region } from 'react-native-maps';

type Props = NativeStackScreenProps<RootStackParamList, 'PlaceDetails'>;

export default function PlaceDetailsScreen({ route, navigation }: Props) {
  const { place } = route.params;
  const [showMap, setShowMap] = useState(false);
  const ANDROID_TOP_OFFSET = Platform.OS === 'android' ? 20 : 0;

  const { isFavorite, toggleFavorite } = useFavorites();
  const fav = isFavorite(place.id);

  const onShare = async () => {
    try {
      await Share.share({
        title: place.title,
        message: `${place.title} — ${place.coords}`,
      });
    } catch {}
  };

  const parsedRegion: Region | null = useMemo(() => {
    if (!place.coords || typeof place.coords !== 'string') return null;

    const norm = place.coords
      .replace(/°/g, '')
      .replace(/\s+/g, ' ')
      .trim();

    const m = norm.match(/([\-+]?\d+(\.\d+)?)\s*([NSns]),\s*([\-+]?\d+(\.\d+)?)\s*([EWew])/);
    if (!m) return null;

    let lat = parseFloat(m[1]);
    let lng = parseFloat(m[4]);
    const ns = m[3].toUpperCase();
    const ew = m[6].toUpperCase();

    if (ns === 'S') lat = -Math.abs(lat);
    if (ns === 'N') lat = Math.abs(lat);
    if (ew === 'W') lng = -Math.abs(lng);
    if (ew === 'E') lng = Math.abs(lng);

    if (Number.isNaN(lat) || Number.isNaN(lng)) return null;

    return {
      latitude: lat,
      longitude: lng,
      latitudeDelta: 0.15,
      longitudeDelta: 0.15,
    };
  }, [place.coords]);

  const fallbackRegion: Region = {
    latitude: 23.6345,
    longitude: -102.5528,
    latitudeDelta: 8,
    longitudeDelta: 8,
  };

  return (
    <ImageBackground source={require('../assets/background.png')} style={styles.bg} resizeMode="cover">
      <SafeAreaView style={[styles.safe, { paddingTop: ANDROID_TOP_OFFSET }]}>

        <View style={styles.topBar}>
          <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()} activeOpacity={0.9}>
            <Text style={styles.backIcon}>{'\u2039'}</Text>
          </TouchableOpacity>

          <View style={styles.titlePill}>
            <Text style={styles.titleText}>Popular places</Text>
          </View>
        </View>

        <View style={styles.containerCard}>
          <Image source={place.heroImage} style={styles.hero} resizeMode="cover" />

          <Text style={styles.placeTitle}>{place.title}</Text>
          <Text style={styles.coords}>{place.coords}</Text>

          {!showMap ? (
            <Text style={styles.desc}>{place.description}</Text>
          ) : (
            <View style={styles.mapBox}>
              <MapView
                style={StyleSheet.absoluteFill}
                initialRegion={parsedRegion ?? fallbackRegion}
              >
                <Marker
                  coordinate={{
                    latitude: (parsedRegion ?? fallbackRegion).latitude,
                    longitude: (parsedRegion ?? fallbackRegion).longitude,
                  }}
                  title={place.title}
                  description={place.coords}
                />
              </MapView>
            </View>
          )}

          <View style={styles.actions}>
            <TouchableOpacity onPress={() => setShowMap(v => !v)} style={styles.actionBtn} activeOpacity={0.9}>
              <Text style={styles.actionText}>{showMap ? 'Close map' : 'Open on map'}</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={onShare} style={styles.actionBtn} activeOpacity={0.9}>
              <Text style={styles.actionText}>Share</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => toggleFavorite(place)}
              activeOpacity={0.9}
              style={[styles.heartBtn, fav ? styles.heartFilled : styles.heartOutline]}
            >
              <Text style={[styles.heartIcon, fav ? styles.heartIconDark : styles.heartIconGold]}>
                {fav ? '♥' : '♡'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bg: { flex: 1, backgroundColor: '#000' },
  safe: { flex: 1, paddingHorizontal: 16 },

  topBar: { marginTop: 8, marginBottom: 10, alignItems: 'center', justifyContent: 'center' },
  backBtn: {
    position: 'absolute', left: 0,
    width: 44, height: 44, backgroundColor: '#281830',
    borderRadius: 12, alignItems: 'center', justifyContent: 'center',
  },
  backIcon: { color: '#F7C54F', fontSize: 24, marginTop: -2 },
  titlePill: {
    backgroundColor: '#2A1C2F', height: 44, minWidth: 190, paddingHorizontal: 18,
    borderRadius: 14, alignItems: 'center', justifyContent: 'center',
  },
  titleText: { color: '#fff', fontSize: 16, fontWeight: '700' },

  containerCard: {
    width: 361, alignSelf: 'center', backgroundColor: '#281830',
    borderRadius: 22, padding: 16, marginTop: 6,
  },
  hero: { width: '100%', height: 140, borderRadius: 14, marginBottom: 14, backfaceVisibility: 'hidden' },
  placeTitle: { color: '#FFFFFF', fontSize: 22, fontWeight: '800' },
  coords: { color: '#F7C54F', marginTop: 6, marginBottom: 10 },
  desc: { color: 'rgba(255,255,255,0.9)', lineHeight: 20, fontSize: 14 },

  mapBox: {
    width: '100%', height: 170, backgroundColor: '#1C1121',
    borderRadius: 16, overflow: 'hidden', marginTop: 6,
  },

  actions: { flexDirection: 'row', columnGap: 10, marginTop: 16 },
  actionBtn: {
    flexGrow: 1, height: 48, backgroundColor: '#F7C54F',
    borderRadius: 16, alignItems: 'center', justifyContent: 'center',
  },
  actionText: { color: '#1C1121', fontWeight: '800' },

  heartBtn: {
    width: 48, height: 48, borderRadius: 16, alignItems: 'center', justifyContent: 'center',
    borderWidth: 2,
  },
  heartOutline: { borderColor: '#F7C54F', backgroundColor: 'transparent' },
  heartFilled: { borderColor: '#F7C54F', backgroundColor: '#F7C54F' },
  heartIcon: { fontSize: 18, fontWeight: '900' },
  heartIconGold: { color: '#F7C54F' },
  heartIconDark: { color: '#1C1121' },
});