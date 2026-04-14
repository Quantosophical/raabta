import { Tabs } from 'expo-router';
import { colors } from '../../constants/Colors';
import { typography as typo } from '../../constants/Typography';
import { Ionicons } from '@expo/vector-icons';

export default function TouristTabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: 'rgba(255, 255, 255, 0.9)',
          position: 'absolute',
          bottom: 0,
          elevation: 0,
          borderTopWidth: 1,
          borderTopColor: colors.borderLight,
        },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarLabelStyle: {
          fontFamily: typo.labelMD.fontFamily,
          fontSize: 10,
        },
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Explore',
          tabBarIcon: ({ color }) => <Ionicons name="compass" size={24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="phrasebook"
        options={{
          title: 'Phrases',
          tabBarIcon: ({ color }) => <Ionicons name="language" size={24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ color }) => <Ionicons name="person" size={24} color={color} />,
        }}
      />
    </Tabs>
  );
}
