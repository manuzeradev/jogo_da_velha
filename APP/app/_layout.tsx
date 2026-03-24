import { Stack } from 'expo-router';
import { GameProvider } from '../context/GameContext';

export default function RootLayout() {
  return (
    <GameProvider>
      <Stack screenOptions={{ headerShown: false }}>
        {/* Tela de Login */}
        <Stack.Screen name="index" />
        {/* Grupo de abas (Tabs) */}
        <Stack.Screen name="(tabs)" />
      </Stack>
    </GameProvider>
  );
}
