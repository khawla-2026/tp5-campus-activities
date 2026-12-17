import { router, useLocalSearchParams } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { activites } from '../../data/activities';
export default function DetailActiviteScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const activite = activites.find((a) => a.id === id);
  if (!activite) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Activité introuvable</Text>
        <Pressable style={styles.button} onPress={() => router.replace('/activities')}>
          <Text style={styles.buttonText}>Retour aux activités</Text>
        </Pressable>
      </View>
    );
  }
  const placesRestantes = activite.capacite - activite.inscrits;
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{activite.titre}</Text>
      <Text style={styles.text}>Catégorie : {activite.categorie}</Text>
      <Text style={styles.text}>Lieu : {activite.lieu}</Text>
      <Text style={styles.text}>Description : {activite.description}</Text>
      <Text style={styles.text}>Capacité : {activite.capacite}</Text>
      <Text style={styles.text}>Inscrits : {activite.inscrits}</Text>
      <Text style={styles.text}>Places restantes : {placesRestantes}</Text>
      <Text style={placesRestantes === 0 ? styles.complete : styles.disponible}>
        {placesRestantes === 0 ? 'Complet' : 'Places disponibles'}
      </Text>
      <Pressable style={styles.button} onPress={() => router.replace('/activities')}>
        <Text style={styles.buttonText}>Retour</Text>
      </Pressable>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 25,
    backgroundColor: '#F5F7FA',
  },
  title: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#245B8F',
    textAlign: 'center',
    marginBottom: 25,
  },
  text: {
    fontSize: 16,
    marginBottom: 15,
    color: '#333333',
  },
  complete: {
    color: '#D32F2F',
    fontWeight: 'bold',
    marginBottom: 20,
  },
  disponible: {
    color: '#2E7D32',
    fontWeight: 'bold',
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#245B8F',
    padding: 15,
    borderRadius: 8,
    marginTop: 15,
  },
  buttonText: {
    color: '#FFFFFF',
    textAlign: 'center',
    fontWeight: 'bold',
  },
}); 