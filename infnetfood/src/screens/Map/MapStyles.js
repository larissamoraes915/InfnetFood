import { StyleSheet, Dimensions } from 'react-native';

export const styles = StyleSheet.create({
  container: { flex: 1 },
  map: { 
    width: Dimensions.get('window').width, 
    height: Dimensions.get('window').height 
  },
  callout: { padding: 10, width: 160, backgroundColor: '#FFF' },
  calloutTitle: { fontWeight: 'bold', color: '#1B365D', fontSize: 14 },
  calloutSub: { fontSize: 11, color: '#27AE60', marginTop: 2 }
});