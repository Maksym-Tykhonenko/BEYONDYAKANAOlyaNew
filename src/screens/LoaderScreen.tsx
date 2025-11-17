import React, { useEffect } from 'react';
import { View, StyleSheet, ImageBackground } from 'react-native';
import { WebView } from 'react-native-webview';

export default function LoaderScreen({ navigation }: any) {
  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace('Onboarding');
    }, 5000);
    return () => clearTimeout(timer);
  }, [navigation]);

  const html = `
<html>
<head>
  <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1"/>
  <meta name="color-scheme" content="light"/>
  <style>
    :root { color-scheme: light; }
    html,body { margin:0; padding:0; height:100%; background:transparent; overflow:hidden; }
    .wrap { width:100%; height:100%; display:flex; align-items:center; justify-content:center; }
    .loader {
      --fill-color:#490C67;
      --shine-color:#681C8E55;
      transform:scale(0.8);
      width:120px; height:auto; position:relative;
      filter:drop-shadow(0 0 18px var(--shine-color)) drop-shadow(0 0 28px var(--shine-color));
    }
    .loader svg { color:#681C8E; }
    .loader #pegtopone { position:absolute; animation:flowe-one 1s linear infinite; }
    .loader #pegtoptwo { position:absolute; opacity:0; transform:scale(0) translateY(-200px) translateX(-100px); animation:flowe-two 1s linear infinite; animation-delay:0.3s; }
    .loader #pegtopthree { position:absolute; opacity:0; transform:scale(0) translateY(-200px) translateX(100px);  animation:flowe-three 1s linear infinite; animation-delay:0.6s; }

    @keyframes flowe-one {
      0% { transform:scale(0.5) translateY(-200px); opacity:0; }
      25% { transform:scale(0.75) translateY(-100px); opacity:1; }
      50% { transform:scale(1) translateY(0); opacity:1; }
      75% { transform:scale(0.5) translateY(50px); opacity:1; }
      100% { transform:scale(0) translateY(100px); opacity:0; }
    }
    @keyframes flowe-two {
      0% { transform:scale(0.5) rotateZ(-10deg) translateY(-200px) translateX(-100px); opacity:0; }
      25% { transform:scale(1) rotateZ(-5deg) translateY(-100px) translateX(-50px); opacity:1; }
      50% { transform:scale(1) rotateZ(0deg) translateY(0) translateX(-25px); opacity:1; }
      75% { transform:scale(0.5) rotateZ(5deg) translateY(50px) translateX(0); opacity:1; }
      100% { transform:scale(0) rotateZ(10deg) translateY(100px) translateX(25px); opacity:0; }
    }
    @keyframes flowe-three {
      0% { transform:scale(0.5) rotateZ(10deg) translateY(-200px) translateX(100px); opacity:0; }
      25% { transform:scale(1) rotateZ(5deg) translateY(-100px) translateX(50px); opacity:1; }
      50% { transform:scale(1) rotateZ(0deg) translateY(0) translateX(25px); opacity:1; }
      75% { transform:scale(0.5) rotateZ(-5deg) translateY(50px) translateX(0); opacity:1; }
      100% { transform:scale(0) rotateZ(-10deg) translateY(100px) translateX(-25px); opacity:0; }
    }
  </style>
</head>
<body>
  <div class="wrap">
    <div class="loader">
      <svg id="pegtopone" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
        <path d="M63,37c-6.7-4-4-27-13-27s-6.3,23-13,27-27,4-27,13,20.3,9,27,13,4,27,13,27,6.3-23,13-27,27-4,27-13-20.3-9-27-13Z" fill="var(--fill-color)"/>
      </svg>
      <svg id="pegtoptwo" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
        <path d="M63,37c-6.7-4-4-27-13-27s-6.3,23-13,27-27,4-27,13,20.3,9,27,13,4,27,13,27,6.3-23,13-27,27-4,27-13-20.3-9-27-13Z" fill="var(--fill-color)"/>
      </svg>
      <svg id="pegtopthree" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
        <path d="M63,37c-6.7-4-4-27-13-27s-6.3,23-13,27-27,4-27,13,20.3,9,27,13,4,27,13,27,6.3-23,13-27,27-4,27-13-20.3-9-27-13Z" fill="var(--fill-color)"/>
      </svg>
    </div>
  </div>
</body>
</html>`;


  return (
    <ImageBackground
      source={require('../assets/background.png')} 
      style={styles.bg}
      resizeMode="cover"
    >
      <View style={styles.center}>
        <WebView
          originWhitelist={['*']}
          source={{ html }}
          style={styles.webview}
          scrollEnabled={false}
          androidHardwareAccelerationDisabled={false}
          containerStyle={{ backgroundColor: 'transparent' as any }}
        />
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bg: { flex: 1 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  webview: {
    width: 220,   
    height: 220,
    backgroundColor: 'transparent',
  },
});
