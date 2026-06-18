import { useState, useEffect } from 'react';
import {
  View, Text, FlatList, ActivityIndicator,
  StyleSheet, RefreshControl,
} from 'react-native';

export default function ArticlesScreen() {
  const [articles,   setArticles]   = useState([]);
  const [loading,    setLoading]    = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error,      setError]      = useState(null);

  const fetchArticles = async () => {
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/posts');
      if (!response.ok) throw new Error('Erreur ' + response.status);
      setArticles(await response.json());
      setError(null);
    } catch {
      setError('Impossible de charger les articles.');
    }
  };

  useEffect(() => {
    fetchArticles().finally(() => setLoading(false));
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchArticles();
    setRefreshing(false);
  };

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
    <View style={styles.container}>
      <FlatList
        data={articles}
        keyExtractor={(item) => item.id.toString()}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor="#3b82f6"
            colors={['#3b82f6']}
          />
        }
        ListHeaderComponent={
          <Text style={styles.header}>📰 Articles ({articles.length})</Text>
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>{item.id} · {item.title}</Text>
            <Text style={styles.cardBody} numberOfLines={2}>{item.body}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f172a' },
  center:    { justifyContent: 'center', alignItems: 'center' },
  header:    { fontSize: 18, fontWeight: '700', color: '#f1f5f9', padding: 12 },
  error:     { color: '#fca5a5', fontSize: 15 },
  card:      { backgroundColor: '#1e293b', borderRadius: 10, padding: 14, marginHorizontal: 12, marginBottom: 10, borderLeftWidth: 3, borderLeftColor: '#3b82f6' },
  cardTitle: { fontSize: 14, fontWeight: '700', color: '#e2e8f0', marginBottom: 4 },
  cardBody:  { fontSize: 12.5, color: '#94a3b8', lineHeight: 18 },
});
