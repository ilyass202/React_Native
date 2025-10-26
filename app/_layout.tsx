import { SplashScreen, Stack } from 'expo-router';
import React, { useEffect } from 'react';
import {GlobalProvider} from '../context/GlobalProvider'
import { useFonts } from 'expo-font';

SplashScreen.preventAutoHideAsync();
const AppRoot = () => {
  const [loadedFonts, error] = useFonts({
    "Poopins-Black": require("../assets/fonts/Poppins-Black.ttf"),
    "Poopins-Bold": require("../assets/fonts/Poppins-Bold.ttf"),
    "Poopins-ExtraBold": require("../assets/fonts/Poppins-ExtraBold.ttf"),
    "Poopins-ExtraLight": require("../assets/fonts/Poppins-ExtraLight.ttf"),
    "Poopins-Light": require("../assets/fonts/Poppins-Light.ttf"),
    "Poopins-Medium": require("../assets/fonts/Poppins-Medium.ttf"),
    "Poopins-Regular": require("../assets/fonts/Poppins-Regular.ttf"),
    "Poopins-SemiBold": require("../assets/fonts/Poppins-SemiBold.ttf"),
    "Poopins-Thin": require("../assets/fonts/Poppins-Thin.ttf"),
  })
 useEffect(() => {
  if(error){
    throw error
  }
  if(!loadedFonts){
    SplashScreen.hideAsync();
  }
  },[loadedFonts, error])
  return (
    <GlobalProvider>
     <Stack>
       <Stack.Screen name="index" options={{ headerShown: false }} />
       <Stack.Screen name="(auth)" options={{headerShown: false}}/>
       <Stack.Screen name="(Tabs)" options={{headerShown: false}}/>
       <Stack.Screen name="search" options={{headerShown: false}}/>
     </Stack>
    </GlobalProvider>
  )
}

export default AppRoot

