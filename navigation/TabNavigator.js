import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import ArticlesScreen from '../screens/ArticlesScreen';
import TachesScreen   from '../screens/TachesScreen';
import ProfilScreen   from '../screens/ProfilScreen';
import { TachesProvider, useTaches } from '../contexts/TachesContext';

const Tab = createBottomTabNavigator();

function TabNavigatorContent() {
  const { todoCount } = useTaches();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          const icons = {
            Articles: focused ? 'newspaper'  : 'newspaper-outline',
            Taches:   focused ? 'checkbox'   : 'checkbox-outline',
            Profil:   focused ? 'person'     : 'person-outline',
          };
          return <Ionicons name={icons[route.name]} size={size} color={color} />;
        },
        tabBarActiveTintColor:   '#3b82f6',
        tabBarInactiveTintColor: '#64748b',
        tabBarStyle: { backgroundColor: '#1e293b', borderTopColor: '#334155' },
        headerStyle:     { backgroundColor: '#0f172a' },
        headerTintColor: '#f1f5f9',
      })}
    >
      <Tab.Screen name="Articles" component={ArticlesScreen} options={{ title: 'Articles' }} />
      <Tab.Screen
        name="Taches"
        component={TachesScreen}
        options={{
          title: 'Tâches',
          tabBarBadge: todoCount > 0 ? todoCount : undefined,
        }}
      />
      <Tab.Screen name="Profil" component={ProfilScreen} options={{ title: 'Profil' }} />
    </Tab.Navigator>
  );
}

export function TabNavigator() {
  return (
    <TachesProvider>
      <TabNavigatorContent />
    </TachesProvider>
  );
}
