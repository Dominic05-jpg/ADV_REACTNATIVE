import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

export default function RootLayout() {
  return (
    <>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" /> 
        <Stack.Screen name="home" />  
        <Stack.Screen name="orders" options={{ headerShown: true, title: 'My Cats' }} />
      </Stack>
      <StatusBar style="dark" />
    </>
  );
}