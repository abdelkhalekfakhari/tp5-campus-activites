import { useLocalSearchParams } from 'expo-router';
import { FlatList, Text, View, StyleSheet } from 'react-native';
import { activites, placesRestantes } from '../../data/activites';
import { CarteActivite } from '../../components/CarteActivite';

export default function ListeActivites() {
  const { categorie, disponibles } = useLocalSearchParams<{
    categorie?: string;
    disponibles?: string;
  }>();

  const liste = activites.filter((a) => {
    const bonneCategorie = !categorie || a.categorie === categorie;
    const bonneDisponibilite = disponibles !== '1' || placesRestantes(a) > 0;
    return bonneCategorie && bonneDisponibilite;
  });

  return (
    <View style={styles.page}>
      <Text style={styles.titre}>{liste.length} activité(s)</Text>
      <FlatList
        data={liste}
        keyExtractor={(a) => a.id}
        renderItem={({ item }) => <CarteActivite activite={item} />}
        ListEmptyComponent={<Text style={styles.vide}>Aucune activité trouvée.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, padding: 16, backgroundColor: '#fff' },
  titre: { fontSize: 21, fontWeight: 'bold', color: '#00235C', marginBottom: 14 },
  vide: { fontSize: 16, color: '#4C5360', textAlign: 'center', marginTop: 30 },
});