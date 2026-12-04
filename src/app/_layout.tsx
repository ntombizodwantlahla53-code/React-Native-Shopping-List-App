import { Stack } from "expo-router";
import { Provider } from "react-redux";
import { store } from "../Redux/store";

export default function RootLayout() {
  return (
    <Provider store={store}>
      <Stack />
    </Provider>
  );
}
// import { DarkTheme, DefaultTheme, ThemeProvider } from 'expo-router';
// import * as SplashScreen from 'expo-splash-screen';
// import { useColorScheme } from 'react-native';
// import Home from './home';

// SplashScreen.preventAutoHideAsync();
// import { Stack } from 'expo-router';

// export default function TabLayout() {
//   return (
//     <Stack screenOptions={{ headerShown: false }}>
//       <Stack.Screen name="index" />
//       <Stack.Screen name="login" />
//       <Stack.Screen name="home" />
//       <Stack.Screen name="viewlist" />
//       <Stack.Screen name="edit-note" />
//     </Stack>
//   );
// }