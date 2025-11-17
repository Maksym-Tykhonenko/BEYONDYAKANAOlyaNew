import React, { useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  SafeAreaView,
  TouchableOpacity,
  Image,
  FlatList,
  Platform,
} from 'react-native';

type Place = {
  id: string;
  title: string;
  coords: string;
  snippet: string;
  img: any;
};

export default function PopularPlacesScreen({ navigation }: any) {
  const ANDROID_TOP_OFFSET = Platform.OS === 'android' ? 10 : 0;
  
  const data = useMemo<Place[]>(
    () => [
      {
        id: 'isla-dolls',
        title: 'Isla de las Muñecas',
        coords: '19.2902° N, 99.0965° W',
        snippet:
          "Amidst the canals of Xochimilco stands an eerie island where thousands of dolls hang from trees, roofs and walls. The owner of the island, Don Julian, once discovered the body of a girl in the canal and began hanging the dolls to appease her spirit. Over time, the island has transformed into a surreal museum of dolls with damaged faces, missing eyes and arms reaching out to visitors. The atmosphere is both enchanting and unsettling - the place seems to have a life of its own, breathing stories and whispers of the past.",
        img: require('../assets/las_munecas.png'),
      },
      {
        id: 'quechula',
        title: 'Quechula (sunken village)',
        coords: '17.375° N, 93.153° W',
        snippet:
          'Hidden at the bottom of the Malpaso Reservoir is the old colonial town of Quechula. Once a bustling settlement with a large stone church, it was completely submerged after a dam was built. When the water level drops, the arches, windows, and dome of the temple rise from the depths, as if the city has returned for a moment from the past. Standing next to these ruins is like looking into the eyes of time that has stopped.',
        img: require('../assets/quechula.png'),
      },
      {
        id: 'tuneles',
        title: 'Túneles de Puebla',
        coords: '19.0413° N, 98.2062° W',
        snippet:
          'For centuries, locals believed that the stories of Puebla’s dungeons were just a legend. But in 2015, during restoration work, a real tunnel system was discovered that stretches under the old city. Some passages are so wide that horsemen could ride through them. Inside, old objects have been preserved - bullets, lamps, toys, remnants of weapons. Now these underground passages are open to tourists and allow you to feel how history lives under the feet of the modern city.',
        img: require('../assets/tuneles_de_puebla.png'),
      },
      {
        id: 'manialtepec',
        title: 'Laguna de Manialtepec',
        coords: '15.8800° N, 97.1000° W',
        snippet:
          'At night, this lagoon glows - its water is filled with phosphorescent microorganisms that react to every movement. When you dip your hand or paddle, a blue glow spreads around, as if the starry sky has fallen into the water. During the day, the lagoon is quiet, covered with mangrove forests, where birds sing. But at night - it turns into a magical portal of light.',
        img: require('../assets/laguna_de_manialtepec.png'),
      },
      {
        id: 'candelaria',
        title: 'Cueva de la Candelaria',
        coords: '25.0000° N, 103.5000° W',
        snippet:
          'This cave is a silent temple of ancestors. In it, archaeologists have found ancient burials, wrapped in cloth with ornaments, feathers and shells. Narrow passages lead to deeper halls, where the dampness and darkness preserve the history of thousands of years. Here you feel a reverence for the past - where every stone was part of the ritual of life and death.',
        img: require('../assets/cueva_de_la_candelaria.png'),
      },
      {
        id: 'espantosa',
        title: 'Cueva Espantosa',
        coords: '28.0000° N, 101.0000° W',
        snippet:
          'Among the dry rocks of the Sierra Madre lies a cave where hunters and nomads once lived. It preserves artifacts from thousands of years - fabrics, sandals, tools. Life survived in this cave in the middle of the desert. Locals say that at night it makes sounds - perhaps the wind, perhaps the echoes of ancient voices.',
        img: require('../assets/cueva_espantosa.png'),
      },
      {
        id: 'arco',
        title: 'Arco del Tiempo',
        coords: '16.9000° N, 92.7000° W',
        snippet:
          'In the middle of the canyon of the La Venta River stands a giant natural arch, the highest natural stone bridge in the world. Sunlight penetrates through it, drawing golden reflections on the water. Under it is silence and the feeling that time does not move here. Kayaks float under the arch, and you see how the world around breathes through the stone.',
        img: require('../assets/arco_del_tiempo.png'),
      },
      {
        id: 'matacanes',
        title: 'Matacanes Canyon',
        coords: '23.3000° N, 99.2000° W',
        snippet:
          'The most extreme place for adventure lovers. Here you have to rappel down ropes, jump into waterfalls, swim through caves and mountain pools. The canyon is a natural test strip. The cold water, slippery rocks, and the silence of the jungle all create the feeling of a real wild journey.',
        img: require('../assets/matacanes_canyon.png'),
      },
      {
        id: 'huasteca',
        title: 'Huasteca Potosina',
        coords: '21.4100° N, 98.9900° W',
        snippet:
          'A tropical paradise in the mountains. Waterfalls, turquoise rivers, caves, and green jungle create a dreamlike landscape. The Tamul Waterfall reaches over 300 meters, and the Puente de Dios looks like a natural portal. Here you can swim, jump from rocks, listen to the sound of the water, and dissolve in nature.',
        img: require('../assets/uasteca_potosina.png'),
      },
      {
        id: 'ruta-vertigo',
        title: 'Ruta Vértigo, Parque La Huasteca',
        coords: '25.7000° N, 100.3000° W',
        snippet:
          'The Ruta Vértigo route runs along the cliffs near Monterrey, a narrow trail with hanging bridges, hooks, and steep climbs. You step on the edge and hundreds of meters of air open up before you. Your heart beats faster, but every step is rewarded with an incredible view of the mountain canyons.',
        img: require('../assets/ruta_vertigo_parque_la_huasteca.png'),
      },
    ],
    []
  );

  const openDetails = (place: Place) => {
    navigation.navigate('PlaceDetails', {
      place: {
        id: place.id,
        title: place.title,
        coords: place.coords,
        description: place.snippet,
        heroImage: place.img,
      },
    });
  };

  const renderItem = ({ item }: { item: Place }) => (
    <View style={styles.card}>
      <View style={styles.left}>
        <Text style={styles.title} numberOfLines={1}>{item.title}</Text>
        <Text style={styles.coords} numberOfLines={1}>{item.coords}</Text>
        <Text style={styles.snippet} numberOfLines={2}>{item.snippet}</Text>

        <TouchableOpacity
          style={styles.openBtn}
          activeOpacity={0.9}
          onPress={() => openDetails(item)}
        >
          <Text style={styles.openText}>Open</Text>
        </TouchableOpacity>
      </View>

      <Image source={item.img} style={styles.thumb} resizeMode="cover" />
    </View>
  );

  return (
    <ImageBackground
      source={require('../assets/background.png')}
      style={styles.bg}
      resizeMode="cover"
    >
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
            <Text style={styles.titlePillText}>Popular places</Text>
          </View>
        </View>

        <FlatList
          data={data}
          keyExtractor={(i) => i.id}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: 28, paddingTop: 6 }}
          showsVerticalScrollIndicator={false}
          removeClippedSubviews
          windowSize={7}
          initialNumToRender={6}
        />
      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bg: { flex: 1, backgroundColor: '#000' },
  safe: { flex: 1, paddingHorizontal: 16 },

  topBar: {
    marginTop: 8,
    marginBottom: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backBtn: {
    position: 'absolute',
    left: 0,
    width: 50,
    height: 50,
    backgroundColor: '#281830',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: { color: '#F7C54F', fontSize: 28, marginTop: -2 },

  titlePill: {
    backgroundColor: '#2A1C2F',
    height: 44,
    minWidth: 190,
    paddingHorizontal: 18,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  titlePillText: { color: '#fff', fontSize: 16, fontWeight: '700' },

  card: {
    flexDirection: 'row',
    alignSelf: 'center',
    width: '100%',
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

  thumb: { width: 138, height: 122, borderRadius: 14, backfaceVisibility: 'hidden' },

  openBtn: {
    marginTop: 12,
    width: 92,
    height: 44,
    backgroundColor: '#F7C54F',
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  openText: { color: '#1C1121', fontSize: 16, fontWeight: '800' },
});