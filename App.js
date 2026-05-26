import { useEffect } from "react";
import { useFonts } from "expo-font";
import * as SplashScreen from "expo-splash-screen";
import { SafeAreaProvider, SafeAreaView} from "react-native-safe-area-context";
import { View } from 'react-native';
import { globalStyles } from './assets/styles/styles';
import Header from './components/Header';
import TodoList from './components/TodoList';


// Keep the splash screen visible while we fetch resources
SplashScreen.preventAutoHideAsync();

export default function App() {
  const [areFontsLoaded, errorLoadingFonts] = useFonts({
    "Roboto-Regular": require("./assets/fonts/Roboto/Roboto-Regular.ttf"),
    "Roboto-Bold": require("./assets/fonts/Roboto/Roboto-Bold.ttf"),
  });

  useEffect(() => {
    if (areFontsLoaded || errorLoadingFonts) {
      SplashScreen.hideAsync();
    }
  }, [areFontsLoaded, errorLoadingFonts]);
  if (!areFontsLoaded && !errorLoadingFonts) {
    return null;
  }
  return (
    <SafeAreaProvider style={globalStyles.text}>
      <SafeAreaView style={{flex: 1}}>
        <Header/>
        <View style={globalStyles.container}>
          <TodoList/>
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
