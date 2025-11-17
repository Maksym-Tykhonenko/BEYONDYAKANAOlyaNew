import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  SafeAreaView,
  FlatList,
  Image,
  TouchableOpacity,
  Platform,
} from 'react-native';
import { useFavorites } from '../context/FavoritesContext';

const assetKeyMap: Record<string, any> = {
  las_munecas: require('../assets/las_munecas.png'),
  quechula: require('../assets/quechula.png'),
  tuneles_de_puebla: require('../assets/tuneles_de_puebla.png'),
  laguna_de_manialtepec: require('../assets/laguna_de_manialtepec.png'),
  cueva_de_la_candelaria: require('../assets/cueva_de_la_candelaria.png'),
  cueva_espantosa: require('../assets/cueva_espantosa.png'),
  arco_del_tiempo: require('../assets/arco_del_tiempo.png'),
  matacanes_canyon: require('../assets/matacanes_canyon.png'),
  uasteca_potosina: require('../assets/uasteca_potosina.png'),
  ruta_vertigo_parque_la_huasteca: require('../assets/ruta_vertigo_parque_la_huasteca.png'),
  'ruta_vértigo_parque_la_huasteca': require('../assets/ruta_vertigo_parque_la_huasteca.png'),
};

const idAssetMap: Record<string, any> = {
  'isla-dolls': require('../assets/las_munecas.png'),
  quechula: require('../assets/quechula.png'),
  tuneles: require('../assets/tuneles_de_puebla.png'),
  manialtepec: require('../assets/laguna_de_manialtepec.png'),
  candelaria: require('../assets/cueva_de_la_candelaria.png'),
  espantosa: require('../assets/cueva_espantosa.png'),
  arco: require('../assets/arco_del_tiempo.png'),
  matacanes: require('../assets/matacanes_canyon.png'),
  huasteca: require('../assets/uasteca_potosina.png'),
  'ruta-vertigo': require('../assets/ruta_vertigo_parque_la_huasteca.png'),
};

function stripExt(s: string) {
  return s.replace(/\.(png|jpg|jpeg|webp|gif)$/i, '');
}

function resolveImage(src: any): any | undefined {
  if (!src) return undefined;

  if (typeof src === 'number') return src;

  if (typeof src === 'object' && src.uri) return { uri: String(src.uri) };

  if (typeof src === 'string') {
    const s = src.trim();
    if (s.startsWith('file:') || s.startsWith('content:') || s.startsWith('http')) {
      return { uri: s };
    }
    const key = stripExt(s);
    if (assetKeyMap[key]) return assetKeyMap[key];
  }

  return undefined;
}

function resolveImageFromItem(item: any): any | undefined {
  const candidates: any[] = [item?.img, item?.heroImage];

  for (const src of candidates) {
    const resolved = resolveImage(src);
    if (resolved) return resolved;
  }

  if (item?.id && idAssetMap[item.id]) return idAssetMap[item.id];

  if (typeof item?.img === 'string') {
    const key = stripExt(item.img);
    if (assetKeyMap[key]) return assetKeyMap[key];
  }
  if (typeof item?.heroImage === 'string') {
    const key = stripExt(item.heroImage);
    if (assetKeyMap[key]) return assetKeyMap[key];
  }

  return undefined;
}

export default function SavedPlacesScreen({ navigation }: any) {
  const { favorites, toggleFavorite, isFavorite } = useFavorites();
  const ANDROID_TOP_OFFSET = Platform.OS === 'android' ? 20 : 0;

  const openDetails = (item: any) => {
    const hero = resolveImageFromItem(item);
    navigation.navigate('PlaceDetails', {
      place: {
        id: item.id,
        title: item.title,
        coords: item.coords,
        description: item.description ?? item.snippet ?? '',
        heroImage: hero,
      },
    });
  };

  const renderItem = ({ item }: { item: any }) => {
    const fav = isFavorite(item.id);
    const imageSrc = resolveImageFromItem(item);

    return (
      <View style={styles.card}>
        <View style={styles.left}>
          <Text style={styles.title} numberOfLines={1}>{item.title}</Text>
          <Text style={styles.coords} numberOfLines={1}>{item.coords}</Text>
          <Text style={styles.snippet} numberOfLines={2}>
            {item.snippet ?? item.description ?? ''}
          </Text>

          <View style={styles.row}>
            <TouchableOpacity
              style={styles.openBtn}
              activeOpacity={0.9}
              onPress={() => openDetails(item)}
            >
              <Text style={styles.openText}>Open</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => toggleFavorite(item)}
              activeOpacity={0.9}
              style={[styles.heartBtn, fav ? styles.heartFilled : styles.heartOutline]}
            >
              <Text style={[styles.heartIcon, fav ? styles.heartIconDark : styles.heartIconGold]}>
                {fav ? '♥' : '♡'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {!!imageSrc && (
          <Image source={imageSrc} style={styles.thumb} resizeMode="cover" />
        )}
      </View>
    );
  };

  return (
    <ImageBackground source={require('../assets/background.png')} style={styles.bg} resizeMode="cover">
      <SafeAreaView style={[styles.safe, { paddingTop: ANDROID_TOP_OFFSET }]}>
        <View style={styles.topBar}>
          <TouchableOpacity
            style={styles.backBtn}
            activeOpacity={0.9}
            onPress={() => navigation.goBack?.()}
          >
            <Text style={styles.backIcon}>{'\u2039'}</Text>
          </TouchableOpacity>
          <View style={styles.titlePill}>
            <Text style={styles.titlePillText}>Saved places</Text>
          </View>
        </View>

        {favorites.length === 0 ? (
          <View style={styles.empty}>
            <Text style={styles.emptyText}>No saved places yet</Text>
          </View>
        ) : (
          <FlatList
            data={favorites}
            keyExtractor={(i) => String(i.id)}
            renderItem={renderItem}
            contentContainerStyle={{ paddingBottom: 28, paddingTop: 6 }}
            showsVerticalScrollIndicator={false}
            removeClippedSubviews
            windowSize={7}
            initialNumToRender={8}
          />
        )}
      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bg: { flex: 1 },
  safe: { flex: 1, paddingHorizontal: 16 },

  topBar: { marginTop: 8, marginBottom: 10, alignItems: 'center', justifyContent: 'center' },
  backBtn: {
    position: 'absolute', left: 0, width: 44, height: 44, backgroundColor: '#281830',
    borderRadius: 12, alignItems: 'center', justifyContent: 'center',
  },
  backIcon: { color: '#F7C54F', fontSize: 24, marginTop: -2 },
  titlePill: {
    backgroundColor: '#2A1C2F', height: 44, minWidth: 190, paddingHorizontal: 18,
    borderRadius: 14, alignItems: 'center', justifyContent: 'center',
  },
  titlePillText: { color: '#fff', fontSize: 16, fontWeight: '700' },

  empty: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  emptyText: { color: '#fff', opacity: 0.7 },

  card: {
    flexDirection: 'row',
    alignSelf: 'center',
    width: 361,
    backgroundColor: '#1C1121',
    borderRadius: 22,
    padding: 16,
    marginBottom: 16,
    overflow: 'hidden',
    borderWidth: 1.5,
    borderColor: 'rgba(75, 198, 255, 0.35)',
  },
  left: { flex: 1, paddingRight: 12 },
  title: { color: '#FFFFFF', fontSize: 16, fontWeight: '800' },
  coords: { color: '#F7C54F', marginTop: 6, marginBottom: 6, fontSize: 12 },
  snippet: { color: 'rgba(255,255,255,0.9)', fontSize: 13, lineHeight: 18 },

  row: { flexDirection: 'row', alignItems: 'center', marginTop: 12, columnGap: 10 },

  thumb: { width: 138, height: 122, borderRadius: 14, backfaceVisibility: 'hidden' },

  openBtn: {
    height: 44, paddingHorizontal: 18,
    backgroundColor: '#F7C54F',
    borderRadius: 14, alignItems: 'center', justifyContent: 'center',
  },
  openText: { color: '#1C1121', fontSize: 16, fontWeight: '800' },

  heartBtn: {
    width: 44, height: 44, borderRadius: 14,
    alignItems: 'center', justifyContent: 'center',
    borderWidth: 2,
  },
  heartOutline: { backgroundColor: 'transparent', borderColor: '#F7C54F' },
  heartFilled: { backgroundColor: '#F7C54F', borderColor: '#F7C54F' },
  heartIcon: { fontSize: 18, fontWeight: '900' },
  heartIconGold: { color: '#F7C54F' },
  heartIconDark: { color: '#1C1121' },
});