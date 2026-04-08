import { StyleSheet } from 'react-native';
import { colors } from '../../styles/theme';

export const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFDF5', paddingHorizontal: 20 },
  headerTitle: { fontSize: 28, fontWeight: '900', color: '#1B365D', marginVertical: 25 },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 25, 
    flexDirection: 'row',
    marginBottom: 15,
    padding: 15,
    alignItems: 'center',
  },
  productImage: { width: 80, height: 80, borderRadius: 20 },
  info: { flex: 1, marginLeft: 15 },
  productTitle: { fontSize: 18, fontWeight: 'bold', color: '#1B365D' },
  productPrice: { fontSize: 16, color: '#1B365D', marginTop: 4, fontWeight: '600' },
});