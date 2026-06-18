import { useState } from 'react';
import {
  View, Text, TextInput,
  TouchableOpacity, Alert,
  ActivityIndicator, StyleSheet,
} from 'react-native';
import { signUp } from '../services/authService';
import { getErrorMessage } from '../utils/firebaseErrors';

export default function RegisterScreen({ navigation }) {
  const [email,    setEmail]    = useState('');
  const [password, setPassword] = useState('');
  const [confirm,  setConfirm]  = useState('');
  const [loading,  setLoading]  = useState(false);

  const handleRegister = async () => {
    if (!email || !password || !confirm) {
      Alert.alert('Erreur', 'Remplis tous les champs.');
      return;
    }
    if (password !== confirm) {
      Alert.alert('Erreur', 'Les mots de passe ne correspondent pas.');
      return;
    }
    setLoading(true);
    try {
      await signUp(email, password);
    } catch (err) {
      console.error('[Register]', err.code, err.message);
      Alert.alert('Inscription échouée', getErrorMessage(err.code));
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Créer un compte</Text>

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
      <TextInput
        style={styles.input}
        value={confirm}
        onChangeText={setConfirm}
        placeholder="Confirmer le mot de passe"
        placeholderTextColor="#64748b"
        secureTextEntry
      />

      <TouchableOpacity style={styles.button} onPress={handleRegister} disabled={loading}>
        {loading
          ? <ActivityIndicator color="#fff" />
          : <Text style={styles.buttonText}>S'inscrire</Text>
        }
      </TouchableOpacity>

      <TouchableOpacity style={styles.link} onPress={() => navigation.navigate('Login')}>
        <Text style={styles.linkText}>Déjà un compte ? Se connecter</Text>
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
