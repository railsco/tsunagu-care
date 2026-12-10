import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

// タブのアイコン色。tabBarIcon の color 引数は RN 0.88 で number を含む型になり
// @expo/vector-icons の color 型と合わないため、同じ定数から決める
const TAB_ACTIVE_COLOR = '#0d9488';
const TAB_INACTIVE_COLOR = '#6b7280';

export default function AuthLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: TAB_ACTIVE_COLOR,
        tabBarInactiveTintColor: TAB_INACTIVE_COLOR,
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
        },
        tabBarStyle: {
          height: 88,
          paddingTop: 8,
          paddingBottom: 28,
          backgroundColor: '#fff',
          borderTopWidth: 1,
          borderTopColor: '#e5e7eb',
        },
        tabBarIconStyle: {
          marginBottom: 0,
        },
        headerStyle: {
          backgroundColor: '#0d9488',
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: '600',
          fontSize: 18,
        },
      }}
    >
      <Tabs.Screen
        name="home/index"
        options={{
          title: 'ホーム',
          headerTitle: 'つなぐケア',
          tabBarIcon: ({ focused }) => (
            <Ionicons
              name={focused ? 'home' : 'home-outline'}
              size={28}
              color={focused ? TAB_ACTIVE_COLOR : TAB_INACTIVE_COLOR}
            />
          ),
          tabBarAccessibilityLabel: 'ホーム画面',
        }}
      />
      <Tabs.Screen
        name="log/index"
        options={{
          title: '日記',
          headerTitle: '今日の日記',
          tabBarIcon: ({ focused }) => (
            <Ionicons
              name={focused ? 'create' : 'create-outline'}
              size={28}
              color={focused ? TAB_ACTIVE_COLOR : TAB_INACTIVE_COLOR}
            />
          ),
          tabBarAccessibilityLabel: '日記入力画面',
        }}
      />
      <Tabs.Screen
        name="log/history"
        options={{
          href: null, // タブバーに表示しない
          headerTitle: '過去の日記',
        }}
      />
      <Tabs.Screen
        name="feedback/index"
        options={{
          title: 'ほんね',
          headerTitle: 'ほんね投函',
          tabBarIcon: ({ focused }) => (
            <Ionicons
              name={focused ? 'chatbubble-ellipses' : 'chatbubble-ellipses-outline'}
              size={28}
              color={focused ? TAB_ACTIVE_COLOR : TAB_INACTIVE_COLOR}
            />
          ),
          tabBarAccessibilityLabel: 'ほんね投函画面',
        }}
      />
      <Tabs.Screen
        name="feedback/history"
        options={{
          href: null, // タブバーに表示しない
          headerTitle: '過去の投函',
        }}
      />
      <Tabs.Screen
        name="profile/index"
        options={{
          title: '設定',
          headerTitle: 'プロフィール・設定',
          tabBarIcon: ({ focused }) => (
            <Ionicons
              name={focused ? 'person' : 'person-outline'}
              size={28}
              color={focused ? TAB_ACTIVE_COLOR : TAB_INACTIVE_COLOR}
            />
          ),
          tabBarAccessibilityLabel: 'プロフィール・設定画面',
        }}
      />
    </Tabs>
  );
}
