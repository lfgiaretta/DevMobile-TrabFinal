/**
 * Componente de notificação Toast
 */

import { MaterialIcons } from '@expo/vector-icons';
import React, { useEffect } from 'react';
import {
    Animated,
    StyleSheet,
    Text,
    View,
} from 'react-native';

export type ToastType = 'success' | 'error' | 'info' | 'warning';

interface ToastProps {
  type: ToastType;
  message: string;
  duration?: number;
  onHide?: () => void;
}

export const Toast: React.FC<ToastProps> = ({
  type,
  message,
  duration = 3000,
  onHide,
}) => {
  const slideAnim = React.useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(slideAnim, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start();

    const timer = setTimeout(() => {
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }).start(() => {
        onHide?.();
      });
    }, duration);

    return () => clearTimeout(timer);
  }, [duration, onHide, slideAnim]);

  const getColorScheme = () => {
    const schemes: Record<ToastType, { bg: string; border: string; icon: string; color: string }> = {
      success: {
        bg: '#E8F5E9',
        border: '#4CAF50',
        icon: 'check-circle',
        color: '#2E7D32',
      },
      error: {
        bg: '#FFEBEE',
        border: '#F44336',
        icon: 'error',
        color: '#C62828',
      },
      info: {
        bg: '#E3F2FD',
        border: '#2196F3',
        icon: 'info',
        color: '#1565C0',
      },
      warning: {
        bg: '#FFF3E0',
        border: '#FF9800',
        icon: 'warning',
        color: '#E65100',
      },
    };

    return schemes[type];
  };

  const scheme = getColorScheme();

  return (
    <Animated.View
      style={[
        styles.container,
        {
          transform: [
            {
              translateY: slideAnim.interpolate({
                inputRange: [0, 1],
                outputRange: [-100, 0],
              }),
            },
          ],
          opacity: slideAnim,
        },
      ]}
    >
      <View
        style={[
          styles.toast,
          {
            backgroundColor: scheme.bg,
            borderLeftColor: scheme.border,
          },
        ]}
      >
        <MaterialIcons
          name={scheme.icon as any}
          size={20}
          color={scheme.color}
        />
        <Text
          style={[
            styles.message,
            { color: scheme.color },
          ]}
          numberOfLines={2}
        >
          {message}
        </Text>
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 40,
    left: 20,
    right: 20,
    zIndex: 1000,
  },
  toast: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderLeftWidth: 4,
    gap: 12,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3,
  },
  message: {
    flex: 1,
    fontSize: 14,
    fontWeight: '500',
  },
});
