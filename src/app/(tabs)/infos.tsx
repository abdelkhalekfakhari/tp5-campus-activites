import { View, Text, StyleSheet } from 'react-native';

export default function Infos() {
  return (
    <View style={styles.page}>
      <Text style={styles.titre}>À propos</Text>
      <Text>Faculté des Sciences Appliquées – Ouarzazate</Text>
      <Text>Module : IAIL S5</Text>
      <Text>Toutes les données sont locales.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, padding: 24, gap: 14 },
  titre: { fontSize: 23, fontWeight: 'bold', color: '#00235C' },
});