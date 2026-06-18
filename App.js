import { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './firebase';
import { TabNavigator } from './navigation/TabNavigator';
import { AuthStack } from './navigation/AuthStack';

export default function App() {
  const [user,    setUser]    = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // onAuthStateChanged retourne une fonction de cleanup appelée au démontage
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  // Pendant la vérification du token Firebase, on n'affiche rien
  if (loading) return null;

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        {user ? <TabNavigator /> : <AuthStack />}
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
