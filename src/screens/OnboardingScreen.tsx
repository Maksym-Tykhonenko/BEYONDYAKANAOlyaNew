import React, { useState, useMemo, useRef, useEffect } from 'react';
import { 
  View, 
  Text, 
  Image, 
  StyleSheet, 
  TouchableOpacity, 
  ImageBackground,
  useWindowDimensions, 
  Animated, 
  Easing,
  Platform,
} from 'react-native';

const BG = require('../assets/background.png');
const ONB1 = require('../assets/onb1.png');
const ONB2 = require('../assets/onb2.png');
const ONB3 = require('../assets/onb3.png');

const slides = [
  {
    id: 1,
    title: 'Welcome to Mexico',
    text: 'I am Lucia, your companion on your journey through Mexico. Together we will discover places where history, color and energy live in every street.',
    button: 'START',
    image: ONB1,
  },
  {
    id: 2,
    title: 'Travel easily',
    text: 'I will show you all the most interesting things — pyramids, coasts, cities. You just choose a place, and I will lead you on the path of discovery.',
    button: 'CONTINUE',
    image: ONB2,
  },
  {
    id: 3,
    title: 'Create a memory',
    text: 'Make your own Yak-Ana postcard — a photo, a frame and a bright moment. Save or share to make the trip live even longer.',
    button: "LET'S GO",
    image: ONB3,
  },
];

export default function OnboardingScreen({ navigation }: any) {
  const { width, height } = useWindowDimensions();
  
  const minScale = 0.8; 
  const sW = Math.max(minScale, Math.min(1, width / 393));
  const sH = Math.max(minScale, Math.min(1, height / 852)); 
  const s = Math.min(sW, sH); 

  const [index, setIndex] = useState(0);
  const slide = slides[index];

  const fade = useRef(new Animated.Value(0)).current;
  const slideY = useRef(new Animated.Value(15)).current;
  const imgFade = useRef(new Animated.Value(0)).current; 

  useEffect(() => {

    fade.setValue(0);
    slideY.setValue(15);
    Animated.parallel([
      Animated.timing(fade, { toValue: 1, duration: 450, easing: Easing.out(Easing.quad), useNativeDriver: true }),
      Animated.timing(slideY, { toValue: 0, duration: 450, easing: Easing.out(Easing.quad), useNativeDriver: true }),
    ]).start();

    imgFade.setValue(0);
    Animated.timing(imgFade, { toValue: 1, duration: 550, easing: Easing.out(Easing.ease), useNativeDriver: true }).start();

  }, [index]);

  const imgStyle = useMemo(() => {
  
    const baseTranslateY = Platform.OS === 'ios' ? -20 : -30; 
    
    if (index === 0) {
      return { 
        width: 322 * s, 
        height: 523 * s, 
        transform: [{ translateY: baseTranslateY * s }],
        maxHeight: height * 0.65, 
      };
    }
    return { 
      width: 339 * s, 
      height: 339 * s, 
      transform: [{ translateY: -80 * s }],
    };
  }, [index, s, height]);


  const next = () => {
    if (index < slides.length - 1) setIndex(index + 1);
    else navigation.replace('Home');
  };

  const BOTTOM_HEIGHT = 327 * sH;
  const BOTTOM_WIDTH = 393 * sW;

  return (
    <ImageBackground
      source={BG}
      style={styles.bg}
      resizeMode="cover"
    >
      <View style={[styles.top, { paddingBottom: 20 * s }]}>
        <Animated.Image 
          key={slide.id} 
          source={slide.image} 
          style={[styles.imageBase, imgStyle, { opacity: imgFade }]} 
          resizeMode="contain" 
        />
      </View>

      <View style={styles.bottomWrap} pointerEvents="box-none">
        <View style={[styles.bottom, { 
          width: BOTTOM_WIDTH, 
          height: BOTTOM_HEIGHT,
          borderTopLeftRadius: 24 * s,
          borderTopRightRadius: 24 * s,
          paddingHorizontal: 26 * s,
          paddingTop: 36 * s,
        }]}>
          
          <Animated.View style={{ opacity: fade, transform: [{ translateY: slideY }], alignItems: 'center' }}>
            <Text style={[styles.title, { fontSize: 20 * s, marginBottom: 14 * s }]}>{slide.title}</Text>
            <Text style={[styles.text, { fontSize: 14 * s, lineHeight: 20 * s }]}>{slide.text}</Text>

            <TouchableOpacity 
              onPress={next} 
              style={[styles.btn, { 
                marginTop: 36 * s, 
                width: 180 * s, 
                height: 52 * s, 
                borderRadius: 28 * s 
              }]}
            >
              <Text style={[styles.btnText, { fontSize: 16 * s }]}>{slide.button}</Text>
            </TouchableOpacity>
          </Animated.View>
        </View>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bg: { flex: 1, backgroundColor: '#000' },
  top: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  
  },
  imageBase: {},
  bottomWrap: {
    position: 'absolute',
    left: 0, 
    right: 0, 
    bottom: 0,
    alignItems: 'center',
  },
  bottom: {
    backgroundColor: '#1C1121',
    alignItems: 'center',
   
  },
  title: { 
    color: '#FFD147', 
    fontWeight: '700', 
    textAlign: 'center', 
  },
  text: { 
    color: '#FFFFFF', 
    opacity: 0.8, 
    textAlign: 'center', 
  },
  btn: {
    backgroundColor: '#F7C54F',
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnText: { 
    color: '#1C1121', 
    fontWeight: '700', 
  },
});