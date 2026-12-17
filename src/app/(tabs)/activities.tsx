import { useLocalSearchParams } from 'expo-router';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import CarteActivite from '../../components/CarteActivite';
import { activites } from '../../data/activities';

export default function ActivitesScreen() {
  const { categorie, disponibles } = useLocalSearchParams<{
    categorie?: string;
    disponibles?: string;
  }>();

  const activitesFiltrees = activites.filter((activite) => {
    const correspondCategorie =
      !categorie || activite.categorie === categorie;

    const correspondDisponibilite =
      disponibles !== '1' ||
      activite.capacite - activite.inscrits > 0;

    return correspondCategorie && correspondDisponibilite;
  });

  return (
    <View style={styles.container}>
      <FlatList
        data={activitesFiltrees}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <CarteActivite activite={item} />
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>
            Aucune activité trouvée.
          </Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },
  empty: {
    textAlign: 'center',
    marginTop: 30,
    fontSize: 16,
    color: '#555555',
  },
});