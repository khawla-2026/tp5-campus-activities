import { StyleSheet, Text, View } from 'react-native';

export default function InfosScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>À propos</Text>

      <Text style={styles.text}>
        CampusActivités est une application dédiée
        aux activités du campus.
      </Text>

      <Text style={styles.text}>
        Faculté des Sciences Appliquées de Ouarzazate
      </Text>

      <Text style={styles.text}>
        Filière : Intelligence Artificielle et
        Ingénierie Logicielle (IAIL S5)
      </Text>

      <Text style={styles.note}>
        Les données sont stockées localement dans l'application.
      </Text>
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
    fontSize: 26,
    fontWeight: 'bold',
    color: '#245B8F',
    textAlign: 'center',
    marginBottom: 25,
  },
  text: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 18,
    color: '#333333',
  },
  note: {
    fontSize: 14,
    textAlign: 'center',
    color: '#666666',
    marginTop: 15,
  },
});