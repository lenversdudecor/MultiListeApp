import { useMemo } from 'react';
import {
  View, Text, SectionList, ActivityIndicator,
  StyleSheet, TouchableOpacity,
} from 'react-native';
import { useTaches } from '../contexts/TachesContext';

export default function TachesScreen() {
  const { taches, loading, error, toggleTache } = useTaches();

  const sections = useMemo(() => {
    const aFaire    = taches.filter(t => !t.completed);
    const terminees = taches.filter(t => t.completed);
    return [
      { title: `⏳ À faire (${aFaire.length})`,     data: aFaire },
      { title: `✅ Terminées (${terminees.length})`, data: terminees },
    ];
  }, [taches]);

  if (loading) return (
    <View style={[styles.container, styles.center]}>
      <ActivityIndicator size="large" color="#7c3aed" />
    </View>
  );

  if (error) return (
    <View style={[styles.container, styles.center]}>
      <Text style={styles.error}>⚠ {error}</Text>
    </View>
  );

  return (
    <SectionList
      style={styles.container}
      sections={sections}
      keyExtractor={(item) => item.id.toString()}
      renderSectionHeader={({ section }) => (
        <Text style={styles.sectionTitle}>{section.title}</Text>
      )}
      renderItem={({ item }) => (
        <TouchableOpacity
          style={styles.todoRow}
          onPress={() => toggleTache(item.id)}
          activeOpacity={0.7}
        >
          <View style={[styles.checkbox, item.completed && styles.checkboxDone]} />
          <Text style={[styles.todoText, item.completed && styles.todoTextDone]} numberOfLines={1}>
            {item.title}
          </Text>
        </TouchableOpacity>
      )}
    />
  );
}

const styles = StyleSheet.create({
  container:    { flex: 1, backgroundColor: '#0f172a' },
  center:       { justifyContent: 'center', alignItems: 'center' },
  error:        { color: '#fca5a5' },
  sectionTitle: { fontSize: 13, fontWeight: '700', color: '#c4b5fd', backgroundColor: '#0f172a', padding: 10, paddingTop: 16 },
  todoRow:      { flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: '#1e293b', marginHorizontal: 12, marginBottom: 6, padding: 10, borderRadius: 8 },
  checkbox:     { width: 16, height: 16, borderRadius: 4, borderWidth: 1.5, borderColor: '#475569' },
  checkboxDone: { backgroundColor: '#34d399', borderColor: '#34d399' },
  todoText:     { color: '#cbd5e1', fontSize: 13, flex: 1 },
  todoTextDone: { color: '#475569', textDecorationLine: 'line-through' },
});
