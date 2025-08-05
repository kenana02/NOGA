import { useEffect } from 'react';
import { Text, Platform } from 'react-native';
import * as SplashScreen from 'expo-splash-screen';
import { useFonts } from './assets/fonts/fonts';
import { Slot } from 'expo-router';

SplashScreen.preventAutoHideAsync();

export default function App() {
  const [fontsLoaded] = useFonts();

  useEffect(() => {
    // خلي النصوص تشتغل بخط افتراضي أولًا
    Text.defaultProps = Text.defaultProps || {};
    Text.defaultProps.style = {
      fontFamily: Platform.OS === 'android' ? 'sans-serif' : 'Arial'
    };

    if (fontsLoaded) {
      // لما يتحمل خط Cairo غيره
      Text.defaultProps.style = { fontFamily: 'Cairo-Regular' };
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  if (!fontsLoaded) {
    // رجع الـ Slot حتى لو الخط ما تحمّل
    return <Slot />;
  }

  return <Slot />;
}
