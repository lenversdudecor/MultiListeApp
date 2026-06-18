import { useState, useEffect } from 'react';
import { View, Text, ScrollView, ActivityIndicator, StyleSheet } from 'react-native';

export default function ProfilScreen() {
  const [user,    setUser]    = useState(null);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users/1');
        if (!response.ok) throw new Error('Erreur ' + response.status);
        const data = await response.json();
        setUser(data);
      } catch (err) {
        setError('Impossible de charger le profil.');
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, []);

  if (loading) return (
    <View style={[styles.container, styles.center]}>
      <ActivityIndicator size="large" color="#3b82f6" />
    </View>
  );

  if (error) return (
    <View style={[styles.container, styles.center]}>
      <Text style={styles.error}>⚠ {error}</Text>
    </View>
  );

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 16 }}>

      <View style={styles.avatarCard}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {user.name.split(' ')[0][0]}{user.name.split(' ')[1]?.[0] ?? ''}
          </Text>
        </View>
        <Text style={styles.name}>{user.name}</Text>
        <Text style={styles.username}>@{user.username}</Text>
      </View>

      <Text style={styles.sectionTitle}>📧 Contact</Text>
      <View style={styles.infoBox}>
        <Text style={styles.infoText}>{user.email}</Text>
      </View>
      <View style={styles.infoBox}>
        <Text style={styles.infoText}>📞 {user.phone}</Text>
      </View>

      <Text style={styles.sectionTitle}>📍 Adresse</Text>
      <View style={styles.infoBox}>
        <Text style={styles.infoText}>
          {user.address.street}, {user.address.suite}{'\n'}
          {user.address.city}, {user.address.zipcode}
        </Text>
      </View>

      <Text style={styles.sectionTitle}>🏢 Entreprise</Text>
      <View style={styles.infoBox}>
        <Text style={styles.infoText}>{user.company.name}</Text>
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container:    { flex: 1, backgroundColor: '#0f172a' },
  center:       { justifyContent: 'center', alignItems: 'center' },
  error:        { color: '#fca5a5' },
  avatarCard:   { alignItems: 'center', backgroundColor: '#1e293b', borderRadius: 12, padding: 20, marginBottom: 16 },
  avatar:       { width: 64, height: 64, borderRadius: 32, backgroundColor: '#3b82f6', justifyContent: 'center', alignItems: 'center', marginBottom: 10 },
  avatarText:   { color: '#fff', fontSize: 22, fontWeight: '700' },
  name:         { color: '#f1f5f9', fontSize: 17, fontWeight: '700' },
  username:     { color: '#64748b', fontSize: 13, marginTop: 2 },
  sectionTitle: { color: '#93c5fd', fontSize: 13, fontWeight: '700', marginBottom: 8, marginTop: 6 },
  infoBox:      { backgroundColor: '#1e293b', borderRadius: 8, padding: 12, marginBottom: 8 },
  infoText:     { color: '#cbd5e1', fontSize: 13, lineHeight: 19 },
});
