import { Tabs } from 'expo-router';
import React from 'react';

import { HapticTab } from '@/components/haptic-tab';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';  //é necessário dar import,
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
        headerShown: false,
        tabBarButton: HapticTab,
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="house.fill" color={color} />, //biblioteca externa, a padrao é IconSymbol (existem outras bibliotecas, como MaterialIcons)
        }}
      />
      <Tabs.Screen
        name="primeiro-ano"
        options={{
          title: '1MIN',
          tabBarIcon: ({ color }) => <MaterialIcons size={28} name="check" color={color} />,
        }}
      />
      <Tabs.Screen
        name="segundo-ano"
        options={{
          title: '2MIN',
          tabBarIcon: ({ color }) => <MaterialIcons size={28} name="done-all" color={color} />,
        }}
      />
      <Tabs.Screen
        name="terceiro-ano"
        options={{
          title: '3MIN',
          tabBarIcon: ({ color }) => <MaterialIcons size={28} name="done-outline" color={color} />,
        }}
      />
    </Tabs>
  );
}
