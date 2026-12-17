import { useLocalSearchParams, useRouter } from 'expo-router';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { activites, placesRestantes } from '../../data/activites';
export default function DetailActivite() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const activite = activites.find((a) => a.id === id);
  function revenir() {
    if (router.canGoBack()) router.back();
    else router.replace('/activites');
  }
  if (!activite) {
    return (
      <View style={styles.page}>
        <Text style={styles.titre}>Activité introuvable</Text>
        <Pressable onPress={revenir} style={styles.bouton}>
          <Text style={styles.boutonTexte}>Retour</Text>
        </Pressable>
      </View>
    );
  }
  const restantes = placesRestantes(activite);
  return (
    <View style={styles.page}>
      <Text style={styles.titre}>{activite.titre}</Text>
      <Text style={styles.texte}>Catégorie : {activite.categorie}</Text>
      <Text style={styles.texte}>Lieu : {activite.lieu}</Text>
      <Text style={styles.texte}>{activite.description}</Text>
      <Text style={styles.texte}>Capacité : {activite.capacite}</Text>
      <Text style={styles.texte}>Inscrits : {activite.inscrits}</Text>
      <Text style={styles.texte}>Places restantes : {restantes}</Text>
      {restantes === 0 && <Text style={styles.complet}>Complet</Text>}
      <Pressable onPress={revenir} style={styles.bouton}>
        <Text style={styles.boutonTexte}>Retour</Text>
      </Pressable>
    </View>
  );
}
const styles = StyleSheet.create({
  page: { flex: 1, padding: 24, gap: 12, backgroundColor: '#fff' },
  titre: { fontSize: 24, fontWeight: 'bold', color: '#00235C' },
  texte: { fontSize: 16, color: '#4C5360' },
  complet: { fontSize: 18, fontWeight: 'bold', color: '#B00020' },
  bouton: { backgroundColor: '#003796', padding: 14, borderRadius: 10, marginTop: 18 },
  boutonTexte: { color: '#fff', textAlign: 'center', fontWeight: 'bold' },
});