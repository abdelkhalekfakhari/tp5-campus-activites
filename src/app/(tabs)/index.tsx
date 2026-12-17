import { Link } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { activites, placesRestantes } from '../../data/activites';

export default function Accueil() {
  const total = activites.length;
  const completes = activites.filter((a) => placesRestantes(a) === 0).length;
  const avecPlaces = total - completes;
  const places = activites.reduce((somme, a) => somme + placesRestantes(a), 0);

  return (
    <View style={styles.page}>
      <Text style={styles.titre}>CampusActivités</Text>
      <Text style={styles.texte}>Activités : {total}</Text>
      <Text style={styles.texte}>Complètes : {completes}</Text>
      <Text style={styles.texte}>Avec des places : {avecPlaces}</Text>
      <Text style={styles.texte}>Places restantes : {places}</Text>

      <Link href={{ pathname: '/activites', params: { categorie: '', disponibles: '' } }} asChild>
        <Pressable style={styles.bouton}>
          <Text style={styles.boutonTexte}>Toutes les activités</Text>
        </Pressable>
      </Link>

      <Link href={{ pathname: '/activites', params: { categorie: 'atelier', disponibles: '1' } }} asChild>
        <Pressable style={styles.bouton}>
          <Text style={styles.boutonTexte}>Ateliers disponibles</Text>
        </Pressable>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, padding: 24, justifyContent: 'center', gap: 14 },
  titre: { fontSize: 24, fontWeight: 'bold', color: '#00235C' },
  texte: { fontSize: 16, color: '#4C5360' },
  bouton: { backgroundColor: '#003796', padding: 15, borderRadius: 12 },
  boutonTexte: { color: '#fff', textAlign: 'center', fontWeight: 'bold' },
});