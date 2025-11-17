import React from 'react';
import {
  View, Text, StyleSheet, ImageBackground,
  TouchableOpacity, Image, SafeAreaView, Share,
  Platform,
} from 'react-native';

export default function InformationScreen({ navigation }: any) {
  const ANDROID_TOP_OFFSET = Platform.OS === 'android' ? 20 : 0;

  const onShare = async () => {
    try {
      await Share.share({
        title: 'BEYOND YAK-ANA',
        message: 'BEYOND YAK-ANA – explore Mexico with a map, facts and memories. Download now!',
      });
    } catch {}
  };

  return (
    <ImageBackground source={require('../assets/background.png')} style={styles.bg} resizeMode="cover">
      <SafeAreaView style={[styles.safe, { paddingTop: ANDROID_TOP_OFFSET }]}>
        <View style={styles.topBar}>
          <TouchableOpacity onPress={() => navigation.goBack?.()} activeOpacity={0.9} style={styles.backBtn}>
            <Text style={styles.backIcon}>{'\u2039'}</Text>
          </TouchableOpacity>
          <View style={styles.titlePill}>
            <Text style={styles.titleText}>Information</Text>
          </View>
        </View>

        <View style={styles.cardWrap}>
          <View style={styles.card}>
            <Image source={require('../assets/logo_yak.png')} style={styles.cardLogo} resizeMode="contain" />
            <Text style={styles.cardText}>
              BEYOND YAK-ANA is a journey into the heart of Mexico.{'\n'}
              A map with the most interesting places, saving your favorite locations and
              unexpected facts that appear when you touch the sombrero.{'\n\n'}
              Feel the atmosphere of a country of colors, traditions and adventures — right from your phone.
            </Text>
            <TouchableOpacity onPress={onShare} style={styles.yellowBtn} activeOpacity={0.9}>
              <Text style={styles.yellowText}>SHARE APP</Text>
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
    position: 'absolute', left: 0, width: 50, height: 50,
    backgroundColor: '#281830', borderRadius: 16, alignItems: 'center', justifyContent: 'center',
  },
  backIcon: { color: '#F7C54F', fontSize: 28, marginTop: -2 },

  titlePill: {
    backgroundColor: '#2A1C2F', height: 44, minWidth: 180, paddingHorizontal: 18,
    borderRadius: 14, alignItems: 'center', justifyContent: 'center',
  },
  titleText: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },

  cardWrap: { alignItems: 'center', marginTop: 26 },

  card: {
    width: 361, height: 524, backgroundColor: '#1C1121',
    borderRadius: 22, borderWidth: 2, borderColor: '#4BC6FF',
    paddingTop: 24, paddingHorizontal: 22, alignItems: 'center',
  },
  cardLogo: { width: 98, height: 98, marginBottom: 18 },
  cardText: { color: '#FFFFFF', opacity: 0.9, fontSize: 14, lineHeight: 20, textAlign: 'center' },

  yellowBtn: {
    marginTop: 26, width: 200, height: 48, borderRadius: 24, backgroundColor: '#F7C54F',
    justifyContent: 'center', alignItems: 'center', shadowColor: '#F7C54F',
    shadowOpacity: 0.25, shadowOffset: { width: 0, height: 6 }, shadowRadius: 10, elevation: 3,
  },
  yellowText: { color: '#1C1121', fontSize: 14, fontWeight: '800' },
});