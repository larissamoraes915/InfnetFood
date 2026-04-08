import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFDF5' },
  coverImage: { width: '100%', height: 220, borderBottomLeftRadius: 40, borderBottomRightRadius: 40 },
  content: { padding: 25, marginTop: -20, backgroundColor: '#FFFDF5', borderTopLeftRadius: 30, borderTopRightRadius: 30 },
  name: { fontSize: 24, fontWeight: '900', color: '#1B365D', marginBottom: 8 },
  infoRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  address: { fontSize: 14, color: '#666', marginLeft: 6 },
  divider: { height: 1, backgroundColor: '#EEE', marginVertical: 15 },
  sectionTitle: { fontSize: 18, fontWeight: '800', color: '#1B365D', marginBottom: 15 },
  menuItemCard: {
    backgroundColor: '#FFF',
    borderRadius: 25,
    flexDirection: 'row',
    padding: 15,
    elevation: 3,
    marginBottom: 30
  },
  itemImage: { width: 70, height: 70, borderRadius: 15 },
  itemInfo: { flex: 1, marginLeft: 15, justifyContent: 'center' },
  itemTitle: { fontSize: 16, fontWeight: 'bold', color: '#1B365D' },
  itemDescription: { fontSize: 12, color: '#999' },
  itemPrice: { fontSize: 14, color: '#27AE60', fontWeight: 'bold', marginTop: 5 },
  orderButton: {
    backgroundColor: '#1B365D',
    padding: 18,
    borderRadius: 18,
    alignItems: 'center',
    marginBottom: 40
  },
  orderButtonText: { color: '#FFF', fontSize: 16, fontWeight: 'bold' }
});