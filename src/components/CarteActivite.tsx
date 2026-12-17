import { Link } from 'expo-router';
import { Pressable, Text, StyleSheet } from 'react-native';
import { Activite, placesRestantes } from '../data/activites';

type Props = { activite: Activite };

export function CarteActivite({ activite }: Props) {
  const restantes = placesRestantes(activite);

  return (
    <Link href={{ pathname: '/activites/[id]', params: { id: activite.id } }} asChild>
      <Pressable style={styles.carte}>
        <Text style={styles.titre}>{activite.titre}</Text>
        <Text style={styles.texte}>Catégorie : {activite.categorie}</Text>
        <Text style={restantes === 0 ? styles.complet : styles.libre}>
          {restantes === 0 ? 'Complet' : `${restantes} places libres`}
        </Text>
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  carte: { backgroundColor: '#F2F7FD', padding: 16, marginBottom: 12,
    borderRadius: 12, borderWidth: 1, borderColor: '#BED1EB' },
  titre: { fontSize: 18, fontWeight: 'bold', color: '#00235C' },
  texte: { fontSize: 15, color: '#4C5360', marginTop: 5 },
  libre: { marginTop: 8, fontWeight: 'bold', color: '#1B6E3A' },
  complet: { marginTop: 8, fontWeight: 'bold', color: '#B00020' },
});