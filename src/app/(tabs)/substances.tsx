import { View, Text, FlatList, StyleSheet } from 'react-native';
import { Link } from 'expo-router';

export default function SubstancesScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Substances &amp; Weaning Plans</Text>
      <FlatList
        data={[]}
        keyExtractor={(item: { id: string }) => item.id}
        ListEmptyComponent={<Text>No substances yet. Add one to get started.</Text>}
        renderItem={({ item }: { item: { id: string } }) => (
          <Link href={{ pathname: '/substance/[id]', params: { id: item.id } }}>
            <Text>{item.id}</Text>
          </Link>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, gap: 12 },
  title: { fontSize: 24, fontWeight: '700' },
});
