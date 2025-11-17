import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image, ImageBackground, SafeAreaView, Platform } from 'react-native';

export default function HomeScreen({ navigation }: any) {
  const ANDROID_TOP_OFFSET = Platform.OS === 'android' ? 20 : 0;

  return (
    <ImageBackground
      source={require('../assets/background.png')}
      style={styles.bg}
      resizeMode="cover"
    >
      <SafeAreaView style={[styles.safe, { paddingTop: ANDROID_TOP_OFFSET }]}>

        <View style={styles.topBar}>
          <Image
            source={require('../assets/image1.png')}
            style={styles.logo}
            resizeMode="contain"
          />

          <TouchableOpacity
            onPress={() => navigation.navigate('Information')}
            style={styles.infoBtn}
            activeOpacity={0.8}
          >
            <Text style={styles.infoIcon}>i</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.heroWrap}>
          <Image
            source={require('../assets/group4.png')}
            style={styles.hero}
            resizeMode="cover"
          />
        </View>

        <View style={styles.buttons}>
          <TouchableOpacity
            onPress={() => navigation.navigate('PopularPlaces')}
            style={styles.primaryBtn}
            activeOpacity={0.9}
          >
            <Text style={styles.primaryText}>Popular places</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => navigation.navigate('CreateMemory')}
            style={styles.secondaryBtn}
            activeOpacity={0.9}
          >
            <Text style={styles.secondaryText}>Create a memory   ＋</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => navigation.navigate('SavedPlaces')}
            style={styles.secondaryBtn}
            activeOpacity={0.9}
          >
            <Text style={styles.secondaryText}>Saved Places   ♥</Text>
          </TouchableOpacity>
        </View>

      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bg: { flex: 1, backgroundColor: '#000' },
  safe: { flex: 1, paddingHorizontal: 16 },
  topBar: {
    marginTop: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logo: { width: 66, height: 66 },
  infoBtn: {
    width: 66,
    height: 66,
    backgroundColor: '#281830',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  infoIcon: { color: '#F7C54F', fontSize: 22, fontWeight: '800' },

  heroWrap: { alignItems: 'center', marginTop: 16 },
  hero: {
    width: 361,
    height: 288,
    borderRadius: 20,
    overflow: 'hidden',
  },

  buttons: { marginTop: 24, alignItems: 'center' },

  primaryBtn: {
    width: 312,
    height: 64,
    backgroundColor: '#F7C54F',
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#F7C54F',
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 12,
    elevation: 3,
    marginBottom: 14,
  },
  primaryText: { color: '#1C1121', fontSize: 18, fontWeight: '800' },

  secondaryBtn: {
    width: 312,
    height: 64,
    backgroundColor: '#1C1121',
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
  },
  secondaryText: { color: '#FFFFFF', fontSize: 16, fontWeight: '700', opacity: 0.95 },
});