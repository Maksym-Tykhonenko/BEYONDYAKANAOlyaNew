import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  View, Text, StyleSheet, ImageBackground, SafeAreaView,
  TouchableOpacity, TextInput, Image, FlatList, Modal,
  Share, Alert, Platform, ScrollView, Animated, Easing,
  PermissionsAndroid, type Permission, useWindowDimensions,
} from 'react-native';
import DateTimePicker, { DateTimePickerEvent } from '@react-native-community/datetimepicker';
import { launchImageLibrary, type ImageLibraryOptions, type Asset } from 'react-native-image-picker';
import { WebView } from 'react-native-webview';
import ViewShot, { captureRef } from 'react-native-view-shot';
import CameraRoll from '@react-native-camera-roll/camera-roll';

type SimplePlace = { id: string; title: string; img: any };

const BACKGROUND_IMG = require('../assets/background.png');
const FRAME_IMG = require('../assets/foto1.png');

export default function CreateMemoryScreen({ navigation }: any) {
  const { width, height } = useWindowDimensions();

  const minScale = 0.8;
  const sW = Math.max(minScale, Math.min(1, width / 390));
  const sH = Math.max(minScale, Math.min(1, height / 844));
  const sBase = Math.min(sW, sH);

  const sForm = sBase * 1.06;
  const sResult = sBase;

  const formTopOffset = 24 * sH;
  const resultTopExtra = 20;
  
  const ANDROID_TOP_OFFSET = Platform.OS === 'android' ? 20 : 0;

  const places = useMemo<SimplePlace[]>(
    () => [
      { id: 'isla-dolls', title: 'Isla de las Muñecas', img: require('../assets/las_munecas.png') },
      { id: 'quechula', title: 'Quechula (sunken village)', img: require('../assets/quechula.png') },
      { id: 'tuneles', title: 'Túneles de Puebla', img: require('../assets/tuneles_de_puebla.png') },
      { id: 'manialtepec', title: 'Laguna de Manialtepec', img: require('../assets/laguna_de_manialtepec.png') },
      { id: 'candelaria', title: 'Cueva de la Candelaria', img: require('../assets/cueva_de_la_candelaria.png') },
      { id: 'espantosa', title: 'Cueva Espantosa', img: require('../assets/cueva_espantosa.png') },
      { id: 'arco', title: 'Arco del Tiempo', img: require('../assets/arco_del_tiempo.png') },
      { id: 'matacanes', title: 'Matacanes Canyon', img: require('../assets/matacanes_canyon.png') },
      { id: 'huasteca', title: 'Huasteca Potosina', img: require('../assets/uasteca_potosina.png') },
      { id: 'ruta-vertigo', title: 'Ruta Vértigo, Parque La Huasteca', img: require('../assets/ruta_vertigo_parque_la_huasteca.png') },
    ],
    []
  );

  const [location, setLocation] = useState<SimplePlace | null>(null);
  const [date, setDate] = useState<Date | null>(null);
  const [desc, setDesc] = useState('');
  const [photo, setPhoto] = useState<{ uri: string } | null>(null);
  const [frameSelected, setFrameSelected] = useState(true);

  const [openDropdown, setOpenDropdown] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [step, setStep] = useState<'form' | 'loading' | 'result'>('form');

  const appear = useRef(new Animated.Value(0)).current;
  const formOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (step === 'result') {
      appear.setValue(0);
      Animated.timing(appear, {
        toValue: 1,
        duration: 550,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }).start();
    }
    if (step === 'form') {
      formOpacity.setValue(0);
      Animated.timing(formOpacity, {
        toValue: 1,
        duration: 400,
        easing: Easing.inOut(Easing.quad),
        useNativeDriver: true,
      }).start();
    }
  }, [step, appear, formOpacity]);

  const resultShotRef = useRef<ViewShot>(null);

  const formatDate = (d: Date | null) =>
    d ? `${String(d.getDate()).padStart(2, '0')}.${String(d.getMonth() + 1).padStart(2, '0')}.${d.getFullYear()}` : '';

  const onPickPhoto = async () => {
    const options: ImageLibraryOptions = { mediaType: 'photo', selectionLimit: 1, quality: 0.9 };
    const res = await launchImageLibrary(options);
    if (res.didCancel) return;
    if (res.errorMessage) { Alert.alert('Gallery error', res.errorMessage); return; }
    const asset: Asset | undefined = res.assets?.[0];
    if (asset?.uri) setPhoto({ uri: asset.uri });
  };

  const onCalendarPress = () => setShowDatePicker(true);
  const onDateChange = (_: DateTimePickerEvent, selected?: Date) => {
    if (Platform.OS === 'android') setShowDatePicker(false);
    if (selected) setDate(selected);
  };

  const onAddMemory = () => {
    if (!location || !photo) {
      Alert.alert('Fill the form');
      return;
    }
    setStep('loading');
    setTimeout(() => setStep('result'), 5000);
  };

  const onShare = async () => {
    try {
      await Share.share({
        title: 'My Yak-Ana memory',
        message: `${location?.title ?? ''}${date ? ` — ${formatDate(date)}` : ''}\n${desc}`,
      });
    } catch {}
  };

  async function ensureAndroidPermissions(): Promise<boolean> {
    if (Platform.OS !== 'android') return true;
    const PERMISSIONS = (PermissionsAndroid as any).PERMISSIONS as Record<string, Permission> | undefined;
    const READ_MEDIA_IMAGES: Permission | undefined = PERMISSIONS?.READ_MEDIA_IMAGES;
    const READ_EXTERNAL_STORAGE: Permission | undefined = PERMISSIONS?.READ_EXTERNAL_STORAGE;
    const WRITE_EXTERNAL_STORAGE: Permission | undefined = PERMISSIONS?.WRITE_EXTERNAL_STORAGE;

    const toRequest: Permission[] = [];
    if (Platform.Version >= 33 && READ_MEDIA_IMAGES) {
      const has = await PermissionsAndroid.check(READ_MEDIA_IMAGES).catch(() => false);
      if (!has) toRequest.push(READ_MEDIA_IMAGES);
    } else {
      if (READ_EXTERNAL_STORAGE) {
        const hasRead = await PermissionsAndroid.check(READ_EXTERNAL_STORAGE).catch(() => false);
        if (!hasRead) toRequest.push(READ_EXTERNAL_STORAGE);
      }
      if (WRITE_EXTERNAL_STORAGE) {
        const hasWrite = await PermissionsAndroid.check(WRITE_EXTERNAL_STORAGE).catch(() => false);
        if (!hasWrite) toRequest.push(WRITE_EXTERNAL_STORAGE);
      }
    }
    if (toRequest.length === 0) return true;
    const res = await PermissionsAndroid.requestMultiple(toRequest);
    return Object.values(res).every((v) => v === PermissionsAndroid.RESULTS.GRANTED);
  }

  const onSaveToGallery = async () => {
    try {
      if (Platform.OS === 'android') {
        const ok = await ensureAndroidPermissions();
        if (!ok) {
          Alert.alert('Permission');
          return;
        }
      }
      const uri = await captureRef(resultShotRef, { format: 'png', quality: 1 });
      const cr: any = CameraRoll as any;
      if (typeof cr.save === 'function') {
        await cr.save(uri, { type: 'photo' });
      } else if (typeof cr.saveAsset === 'function') {
        await cr.saveAsset(uri, { type: 'photo' });
      } else {
        throw new Error('CameraRoll save API not available');
      }
      Alert.alert('Saved');
    } catch (e: any) {
      Alert.alert('Error');
    }
  };

  const loaderHtml = `
  <html><head><meta name="viewport" content="width=device-width, initial-scale=1"/>
  <style>
    html,body{margin:0;padding:0;height:100%;background:transparent;overflow:hidden}
    .wrap{width:100%;height:100%;display:flex;align-items:center;justify-content:center}
    .loader{--fill:#681C8E;--glow:#681C8E33;transform:scale(${sBase * 0.8});width:100px;height:auto;position:relative;filter:drop-shadow(0 0 10px var(--glow));}
    .loader #a{position:absolute;animation:one 1s linear infinite;}
    .loader #b{position:absolute;opacity:0;transform:scale(0) translateY(-200px) translateX(-100px);animation:two 1s linear infinite;animation-delay:.3s;}
    .loader #c{position:absolute;opacity:0;transform:scale(0) translateY(-200px) translateX(100px); animation:three 1s linear infinite;animation-delay:.6s;}
    @keyframes one{0%{transform:scale(.5) translateY(-200px);opacity:0}25%{transform:scale(.75) translateY(-100px);opacity:1}50%{transform:scale(1) translateY(0);opacity:1}75%{transform:scale(.5) translateY(50px);opacity:1}100%{transform:scale(0) translateY(100px);opacity:0}}
    @keyframes two{0%{transform:scale(.5) rotateZ(-10deg) translateY(-200px) translateX(-100px);opacity:0}25%{transform:scale(1) rotateZ(-5deg) translateY(-100px) translateX(-50px);opacity:1}50%{transform:scale(1) rotateZ(0) translateY(0) translateX(-25px);opacity:1}75%{transform:scale(.5) rotateZ(5deg) translateY(50px) translateX(0);opacity:1}100%{transform:scale(0) rotateZ(10deg) translateY(100px) translateX(-25px);opacity:0}}
    @keyframes three{0%{transform:scale(.5) rotateZ(10deg) translateY(-200px) translateX(100px);opacity:0}25%{transform:scale(1) rotateZ(5deg) translateY(-100px) translateX(50px);opacity:1}50%{transform:scale(1) rotateZ(0) translateY(0) translateX(25px);opacity:1}75%{transform:scale(.5) rotateZ(-5deg) translateY(50px) translateX(0);opacity:1}100%{transform:scale(0) rotateZ(-10deg) translateY(100px) translateX(-25px);opacity:0}}
    svg path{fill:var(--fill)}
  </style></head>
  <body><div class="wrap"><div class="loader">
    <svg id="a" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path d="M63,37c-6.7-4-4-27-13-27s-6.3,23-13,27-27,4-27,13,20.3,9,27,13,4,27,13,27,6.3-23,13-27,27-4,27-13-20.3-9-27-13Z"/></svg>
    <svg id="b" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path d="M63,37c-6.7-4-4-27-13-27s-6.3,23-13,27-27,4-27,13,20.3,9,27,13,4,27,13,27,6.3-23,13-27,27-4,27-13-20.3-9-27-13Z"/></svg>
    <svg id="c" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path d="M63,37c-6.7-4-4-27-13-27s-6.3,23-13,27-27,4-27,13,20.3,9,27,13,4,27,13,27,6.3-23,13-27,27-4,27-13-20.3-9-27-13Z"/></svg>
  </div></div></body></html>`;

  const renderForm = () => (
    <Animated.View style={{ flex: 1, opacity: formOpacity }}>
      <View style={[styles.topBar, { marginTop: (8 * sH) + formTopOffset, marginBottom: 10 * sH }]}>
        <TouchableOpacity
         
          style={[styles.backBtn, { width: 50 * sForm, height: 50 * sForm, borderRadius: 12 * sForm }]}
          activeOpacity={0.9}
          onPress={() => navigation.goBack?.()}
        >
          <Text style={[styles.backIcon, { fontSize: 32 * sForm, marginTop: -2 * sForm }]}>{'\u2039'}</Text>
        </TouchableOpacity>
        <View style={[styles.titlePill, { height: 44 * sForm, minWidth: 190 * sForm, paddingHorizontal: 18 * sForm, borderRadius: 14 * sForm }]}>
          <Text style={[styles.titleText, { fontSize: 16 * sForm }]}>Create a memory</Text>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={[styles.scrollContent, { paddingTop: 6 * sH }]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={[styles.card, { borderRadius: 22 * sForm, padding: 16 * sForm, width: 361 * sForm }]}>
          <Text style={[styles.label, { fontSize: 13 * sForm }]}>Add a location</Text>
          <TouchableOpacity
            onPress={() => setOpenDropdown(true)}
            style={[styles.inputLike, { height: 48 * sForm, borderRadius: 12 * sForm, paddingHorizontal: 14 * sForm }]}
            activeOpacity={0.9}
          >
            <Text style={[styles.inputText, { fontSize: 15 * sForm }, !location && { opacity: 0.5 }]}>
              {location ? location.title : 'Select location'}
            </Text>
            <Text style={[styles.chev, { fontSize: 16 * sForm }]}>{'\u25BE'}</Text>
          </TouchableOpacity>

          <Text style={[styles.label, { fontSize: 13 * sForm, marginTop: 14 * sForm }]}>Travel date</Text>
          <View style={styles.inputDateRow}>
            <TextInput
              editable={false}
              placeholder="DD.MM.YYYY"
              placeholderTextColor="rgba(255,255,255,0.45)"
              value={formatDate(date)}
              style={[styles.input, { height: 48 * sForm, borderRadius: 12 * sForm, paddingHorizontal: 14 * sForm, fontSize: 15 * sForm }]}
            />
            <TouchableOpacity
              style={[styles.iconBox, { width: 48 * sForm, height: 48 * sForm, marginLeft: 8 * sForm, borderRadius: 12 * sForm }]}
              activeOpacity={0.7}
              onPress={onCalendarPress}
            >
              <Text style={{ color: '#F7C54F', fontSize: 18 * sForm }}>{'\u{1F4C5}'}</Text>
            </TouchableOpacity>
          </View>
          {showDatePicker && (
            <DateTimePicker
              value={date ?? new Date()}
              mode="date"
              display={Platform.OS === 'ios' ? 'inline' : 'default'}
              onChange={onDateChange}
            />
          )}

          <View style={[styles.row2, { marginTop: 14 * sForm }]}>
            <TextInput
              placeholder="Short description"
              placeholderTextColor="rgba(255,255,255,0.45)"
              value={desc}
              onChangeText={setDesc}
              multiline
              style={[styles.textArea, { marginRight: 10 * sForm, height: 120 * sForm, borderRadius: 12 * sForm, padding: 12 * sForm, fontSize: 15 * sForm }]}
            />
            <TouchableOpacity onPress={onPickPhoto} activeOpacity={0.9} style={[styles.photoBox, { width: 120 * sForm, height: 120 * sForm, borderRadius: 12 * sForm }]}>
              {photo ? (
                <Image source={photo} style={styles.photo} resizeMode="cover" />
              ) : (
                <>
                  <Text style={[styles.addPhotoText, { fontSize: 14 * sForm }]}>ADD PHOTO</Text>
                  <Text style={{ color: '#F7C54F', marginTop: 6 * sForm, fontSize: 20 * sForm }}>{'\u{1F5BC}'}</Text>
                </>
              )}
            </TouchableOpacity>
          </View>

          <Text style={[styles.label, { fontSize: 13 * sForm, marginTop: 12 * sForm }]}>Photo frame</Text>
          <View style={[styles.framesRow, { marginTop: 10 * sForm }]}>
            <TouchableOpacity
              onPress={() => setFrameSelected(true)}
              style={[styles.frameItem, { width: 64 * sForm, height: 64 * sForm, borderRadius: 12 * sForm, borderWidth: 2 * sForm }, frameSelected && styles.frameItemActive]}
              activeOpacity={0.9}
            >
              <Image source={FRAME_IMG} style={{ width: 40 * sForm, height: 58 * sForm }} resizeMode="contain" />
            </TouchableOpacity>
            <Text style={[styles.framesHint, { marginLeft: 12 * sForm, fontSize: 13 * sForm }]}>There will be new frames later</Text>
          </View>

          <TouchableOpacity style={[styles.cta, { marginTop: 18 * sForm, height: 52 * sForm, borderRadius: 26 * sForm }]} activeOpacity={0.9} onPress={onAddMemory}>
            <Text style={[styles.ctaText, { fontSize: 16 * sForm }]}>ADD MEMORY</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <Modal visible={openDropdown} transparent animationType="fade" onRequestClose={() => setOpenDropdown(false)}>
        <View style={styles.modalOverlay}>
          <View style={[styles.dropdown, { width: 340 * sForm, maxHeight: 420 * sForm, borderRadius: 16 * sForm, padding: 12 * sForm, borderWidth: 1.5 * sForm }]}>
            <View style={[styles.dropdownHeader, { marginBottom: 8 * sForm }]}>
              <Text style={[styles.dropdownTitle, { fontSize: 16 * sForm }]}>Add a location</Text>
              <TouchableOpacity onPress={() => setOpenDropdown(false)}>
                <Text style={{ color: '#F7C54F', fontSize: 16 * sForm }}>Close</Text>
              </TouchableOpacity>
            </View>

            <FlatList
              data={places}
              keyExtractor={(i) => i.id}
              renderItem={({ item }) => (
                <TouchableOpacity
                  onPress={() => { setLocation(item); setOpenDropdown(false); }}
                  style={[styles.dropdownItem, { borderRadius: 12 * sForm, padding: 10 * sForm, marginBottom: 8 * sForm }]}
                  activeOpacity={0.9}
                >
                  <Text style={[styles.dropdownItemText, { fontSize: 15 * sForm, marginRight: 10 * sForm }]} numberOfLines={1}>
                    {item.title}
                  </Text>
                  <Image source={item.img} style={[styles.dropdownThumb, { width: 84 * sForm, height: 56 * sForm, borderRadius: 8 * sForm }]} resizeMode="cover" />
                </TouchableOpacity>
              )}
              showsVerticalScrollIndicator
            />
          </View>
        </View>
      </Modal>
    </Animated.View>
  );

  const renderLoader = () => (
    <View style={styles.loaderWrap}>
      <WebView
        originWhitelist={['*']}
        source={{ html: loaderHtml }}
        style={{ width: 220 * sBase, height: 220 * sBase, backgroundColor: 'transparent' }}
        scrollEnabled={false}
      />
    </View>
  );

  const renderResult = () => {
    const fade = appear.interpolate({ inputRange: [0, 1], outputRange: [0, 1] });
    const translateY = appear.interpolate({ inputRange: [0, 1], outputRange: [16, 0] });

    const RESULT_WIDTH = 340 * sResult;
    const RESULT_HEIGHT = 530 * sResult;
    const FRAME_PADDING_S = 28 * sResult;
    const FRAME_TOP_OFFSET = 110 * sResult;

    return (
      <>
        <View style={{ height: (18 * sH) + resultTopExtra }} />
        <ScrollView contentContainerStyle={{ alignItems: 'center', paddingBottom: 24 * sH }} showsVerticalScrollIndicator={false}>
          <Animated.View style={{ opacity: fade, transform: [{ translateY }] }}>
            <ViewShot ref={resultShotRef} options={{ format: 'png', quality: 1 }}>
              <View style={[styles.resultCanvas, { width: RESULT_WIDTH, height: RESULT_HEIGHT }]}>
                {photo && (
                  <Image
                    source={photo}
                    style={[
                      styles.resultPhotoBehind,
                      {
                        top: FRAME_TOP_OFFSET,
                        left: FRAME_PADDING_S,
                        right: FRAME_PADDING_S,
                        bottom: FRAME_TOP_OFFSET,
                        borderRadius: 14 * sResult,
                      },
                    ]}
                    resizeMode="cover"
                  />
                )}

                <Image
                  source={FRAME_IMG}
                  style={[styles.resultFrameTop, { width: RESULT_WIDTH, height: RESULT_HEIGHT }]}
                  resizeMode="contain"
                />

                {!!location && (
                  <View style={[
                    styles.badge,
                    { paddingHorizontal: 14 * sResult, paddingVertical: 8 * sResult, borderRadius: 14 * sResult, top: 134 * sResult, left: 68 * sResult }
                  ]}>
                    <Text style={[styles.badgeText, { fontSize: 14 * sResult }]} numberOfLines={1}>{location.title}</Text>
                  </View>
                )}
                {!!date && (
                  <View style={[
                    styles.badge,
                    { paddingHorizontal: 14 * sResult, paddingVertical: 8 * sResult, borderRadius: 14 * sResult, top: 174 * sResult, right: 58 * sResult }
                  ]}>
                    <Text style={[styles.badgeText, { fontSize: 14 * sResult }]}>{formatDate(date)}</Text>
                  </View>
                )}
                {!!desc && (
                  <View style={[
                    styles.badge,
                    { paddingHorizontal: 14 * sResult, paddingVertical: 8 * sResult, borderRadius: 14 * sResult, bottom: 112 * sResult, minWidth: 160 * sResult, alignSelf: 'center' }
                  ]}>
                    <Text style={[styles.badgeText, { fontSize: 14 * sResult }]} numberOfLines={1}>{desc}</Text>
                  </View>
                )}
              </View>
            </ViewShot>
          </Animated.View>

          <View style={[styles.resultActions, { marginTop: 18 * sResult, columnGap: 14 * sResult }]}>
            <TouchableOpacity style={[styles.shareBtn, { minWidth: 140 * sResult, height: 48 * sResult, borderRadius: 16 * sResult }]} onPress={onShare} activeOpacity={0.9}>
              <Text style={[styles.shareText, { fontSize: 16 * sResult }]}>Share</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.shareBtn, { minWidth: 140 * sResult, height: 48 * sResult, borderRadius: 16 * sResult }]} onPress={onSaveToGallery} activeOpacity={0.9}>
              <Text style={[styles.shareText, { fontSize: 16 * sResult }]}>Load to gallery</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={[styles.backHome, { marginTop: 14 * sResult, height: 48 * sResult, borderRadius: 16 * sResult, borderWidth: 1.5 * sResult, paddingHorizontal: 24 * sResult }]}
            activeOpacity={0.9}
            onPress={() => navigation.replace('Home')}
          >
            <Text style={[styles.backHomeText, { fontSize: 16 * sResult }]}>Back to home</Text>
          </TouchableOpacity>
        </ScrollView>
      </>
    );
  };

  return (
    <ImageBackground source={BACKGROUND_IMG} style={styles.bg} resizeMode="cover">
      <SafeAreaView style={[styles.safe, { paddingHorizontal: 16 * sW, paddingTop: ANDROID_TOP_OFFSET }]}>
        {step === 'form' && renderForm()}
        {step === 'loading' && renderLoader()}
        {step === 'result' && renderResult()}
      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bg: { flex: 1 }, 
  safe: { flex: 1 }, 

  topBar: { alignItems: 'center', justifyContent: 'center' },
  backBtn: { position: 'absolute', left: 0, alignItems: 'center', justifyContent: 'center' },
  backIcon: { color: '#F7C54F' },
  titlePill: { backgroundColor: '#2A1C2F', alignItems: 'center', justifyContent: 'center' },
  titleText: { color: '#fff', fontWeight: '700' },

  scrollContent: { paddingBottom: 32 },

  card: { backgroundColor: '#1C1121', alignSelf: 'center' },
  label: { color: 'rgba(255,255,255,0.65)' },
  inputLike: { backgroundColor: '#2A1C2F', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  inputText: { color: '#fff' },
  chev: { color: '#F7C54F' },
  inputDateRow: { flexDirection: 'row', alignItems: 'center' },
  input: { flex: 1, backgroundColor: '#2A1C2F', color: '#fff' },
  iconBox: { backgroundColor: '#2A1C2F', alignItems: 'center', justifyContent: 'center' },
  row2: { flexDirection: 'row' },
  textArea: { flex: 1, backgroundColor: '#2A1C2F', color: '#fff', textAlignVertical: 'top' },
  photoBox: { backgroundColor: '#2A1C2F', alignItems: 'center', justifyContent: 'center' },
  addPhotoText: { color: '#F7C54F', fontWeight: '800' },
  photo: { width: '100%', height: '100%' },
  framesRow: { flexDirection: 'row', alignItems: 'center' },
  frameItem: { alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: 'transparent', backgroundColor: '#2A1C2F' },
  frameItemActive: { borderColor: '#F7C54F' },
  framesHint: { color: 'rgba(255,255,255,0.5)' },
  cta: { backgroundColor: '#F7C54F', alignItems: 'center', justifyContent: 'center' },
  ctaText: { color: '#1C1121', fontWeight: '900' },

  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', alignItems: 'center', justifyContent: 'center' },
  dropdown: { backgroundColor: '#1C1121', borderWidth: 1.5, borderColor: 'rgba(75, 198, 255, 0.35)' },
  dropdownHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  dropdownTitle: { color: '#fff', fontWeight: '700' },
  dropdownItem: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: '#2A1C2F' },
  dropdownItemText: { color: '#fff', flex: 1 },
  dropdownThumb: {},

  loaderWrap: { flex: 1, alignItems: 'center', justifyContent: 'center' },

  resultCanvas: { alignItems: 'center', justifyContent: 'center' },
  resultPhotoBehind: { position: 'absolute', zIndex: 1 },
  resultFrameTop: { position: 'absolute', zIndex: 3 },
  badge: { position: 'absolute', backgroundColor: '#2A1C2F', zIndex: 4 },
  badgeText: { color: '#fff', fontWeight: '800' },

  resultActions: { flexDirection: 'row', alignSelf: 'center' },
  shareBtn: { backgroundColor: '#F7C54F', alignItems: 'center', justifyContent: 'center' },
  shareText: { color: '#1C1121', fontWeight: '900' },

  backHome: { borderWidth: 1.5, borderColor: '#F7C54F', alignItems: 'center', justifyContent: 'center', alignSelf: 'center' },
  backHomeText: { color: '#F7C54F', fontWeight: '800' },
});