import { useState } from 'react';
import {
  View, Text, TextInput,
  TouchableOpacity, Alert,
  ActivityIndicator, StyleSheet,
} from 'react-native';
import { signIn } from '../services/authService';
import { getErrorMessage } from '../utils/firebaseErrors';

export default function LoginScreen({ navigation }) {
  const [email,    setEmail]    = useState('');
  const [password, setPassword] = useState('');
  const [loading,  setLoading]  = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Erreur', 'Remplis tous les champs.');
      return;
    }
    setLoading(true);
    try {
      await signIn(email, password);
     
    } catch (err) {
      Alert.alert('Connexion échouée', getErrorMessage(err.code));
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Connexion</Text>

      <TextInput
        style={styles.input}
        value={email}
        onChangeText={setEmail}
        placeholder="Email"
        placeholderTextColor="#64748b"
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <TextInput
        style={styles.input}
        value={password}
        onChangeText={setPassword}
        placeholder="Mot de passe"
        placeholderTextColor="#64748b"
        secureTextEntry
      />

      <TouchableOpacity style={styles.button} onPress={handleLogin} disabled={loading}>
        {loading
          ? <ActivityIndicator color="#fff" />
          : <Text style={styles.buttonText}>Se connecter</Text>
        }
      </TouchableOpacity>

      <TouchableOpacity style={styles.link} onPress={() => navigation.navigate('Register')}>
        <Text style={styles.linkText}>Pas encore de compte ? S'inscrire</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container:  { flex: 1, backgroundColor: '#0f172a', justifyContent: 'center', padding: 24 },
  title:      { fontSize: 26, fontWeight: '700', color: '#f1f5f9', marginBottom: 32, textAlign: 'center' },
  input:      { backgroundColor: '#1e293b', color: '#f1f5f9', borderRadius: 10, padding: 14, marginBottom: 14, fontSize: 15 },
  button:     { backgroundColor: '#3b82f6', borderRadius: 10, padding: 15, alignItems: 'center', marginTop: 8 },
  buttonText: { color: '#fff', fontWeight: '700', fontSize: 16 },
  link:       { marginTop: 20, alignItems: 'center' },
  linkText:   { color: '#94a3b8', fontSize: 14 },
});
