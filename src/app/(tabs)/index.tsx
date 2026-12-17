import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { activites } from '../../data/activities';

export default function HomeScreen() {
  const nombreActivites = activites.length;

  const nombreCompletes = activites.filter(
    (a) => a.capacite - a.inscrits === 0
  ).length;

  const nombreDisponibles = activites.filter(
    (a) => a.capacite - a.inscrits > 0
  ).length;

  const totalPlaces = activites.reduce(
    (total, a) => total + (a.capacite - a.inscrits),
    0
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>CampusActivités</Text>
      <Text style={styles.subtitle}>
        Bienvenue sur notre campus !
      </Text>

      <View style={styles.stats}>
        <Text>Nombre d'activités : {nombreActivites}</Text>
        <Text>Activités complètes : {nombreCompletes}</Text>
        <Text>Activités disponibles : {nombreDisponibles}</Text>
        <Text>Places restantes : {totalPlaces}</Text>
      </View>

      <Pressable
        style={styles.button}
        onPress={() => router.push('/activities')}
      >
        <Text style={styles.buttonText}>Toutes les activités</Text>
      </Pressable>
<Pressable
  style={styles.button}
  onPress={() => router.push('/activities?categorie=atelier')}
>
  <Text style={styles.buttonText}>Ateliers</Text>
</Pressable>
      <Pressable
        style={styles.button}
        onPress={() =>
          router.push('/activities?categorie=atelier&disponibles=1')
        }
      >
        <Text style={styles.buttonText}>Ateliers disponibles</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#F5F7FA',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#245B8F',
    textAlign: 'center',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 30,
  },
  stats: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 10,
    gap: 12,
    marginBottom: 25,
  },
  button: {
    backgroundColor: '#245B8F',
    padding: 15,
    borderRadius: 8,
    marginBottom: 12,
  },
  buttonText: {
    color: '#FFFFFF',
    textAlign: 'center',
    fontWeight: 'bold',
  },
});