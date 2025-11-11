/**
 * Layout raiz do aplicativo
 * Configuração do expo-router
 */

import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import { StatusBar } from 'react-native';
import { ToastProvider } from 'react-native-toast-notifications';
import { requestNotificationPermissions, setupNotificationHandlers } from '../src/services/pushNotifications';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  useEffect(() => {
    // Configurar handlers de notificação
    setupNotificationHandlers();
    
    // Solicitar permissões
    requestNotificationPermissions().catch(error => {
      console.error('Erro ao solicitar permissões:', error);
    });
    
    // Esconder splash screen
    SplashScreen.hideAsync();
  }, []);

  return (
    <ToastProvider>
      <>
        <StatusBar barStyle="light-content" backgroundColor="#2196F3" />
        <Stack
          screenOptions={{
            headerShown: false,
          }}
        >
          <Stack.Screen
            name="index"
            options={{
              title: 'Tarefas',
            }}
          />
        </Stack>
      </>
    </ToastProvider>
  );
}
