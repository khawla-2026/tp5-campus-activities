import { router } from 'expo-router';
import { Pressable, StyleSheet, Text } from 'react-native';
import { Activite } from '../data/activities';

type Props = {
  activite: Activite;
};

export default function CarteActivite({ activite }: Props) {
  const placesRestantes = activite.capacite - activite.inscrits;
  const estComplete = placesRestantes === 0;

  return (
    <Pressable
      style={styles.card}
      onPress={() => router.push(`/activities/${activite.id}`)}
    >
      <Text style={styles.titre}>{activite.titre}</Text>

      <Text style={styles.categorie}>
        Catégorie : {activite.categorie}
      </Text>

      <Text>Places restantes : {placesRestantes}</Text>

      <Text style={estComplete ? styles.complete : styles.disponible}>
        {estComplete ? 'Complet' : 'Places disponibles'}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    marginVertical: 8,
    marginHorizontal: 16,
    borderRadius: 10,
    elevation: 3,
  },
  titre: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#245B8F',
    marginBottom: 6,
  },
  categorie: {
    color: '#666666',
    marginBottom: 8,
  },
  complete: {
    color: '#D32F2F',
    fontWeight: 'bold',
    marginTop: 6,
  },
  disponible: {
    color: '#2E7D32',
    fontWeight: 'bold',
    marginTop: 6,
  },
});