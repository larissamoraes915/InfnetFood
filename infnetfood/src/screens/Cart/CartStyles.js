import { StyleSheet } from 'react-native';
import { colors } from '../../styles/theme';

export const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFDF5' },
  itemCard: {
    flexDirection: 'row', backgroundColor: '#FFF', marginHorizontal: 20,
    marginTop: 15, padding: 15, borderRadius: 20, alignItems: 'center',
    elevation: 3, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 10
  },
  itemImg: { width: 65, height: 65, borderRadius: 12 },
  itemInfo: { flex: 1, marginLeft: 15 },
  itemTitle: { fontSize: 16, fontWeight: 'bold', color: colors.softNavy },
  itemSub: { fontSize: 14, color: '#666', marginTop: 3 },
  footer: { 
    backgroundColor: '#FFF', padding: 25, 
    borderTopLeftRadius: 35, borderTopRightRadius: 35,
    elevation: 10
  },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
  totalLabel: { fontSize: 18, color: '#666' },
  totalValue: { fontSize: 26, fontWeight: '900', color: colors.softNavy },
  btnFinish: { 
    backgroundColor: colors.softNavy, padding: 18, 
    borderRadius: 18, alignItems: 'center' 
  },
  btnFinishText: { color: colors.lightButter, fontSize: 18, fontWeight: 'bold' },
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#FFFDF5' },
  emptyText: { fontSize: 18, color: '#999', marginTop: 15 },
  btnBack: { marginTop: 25 },
  btnBackText: { color: colors.softNavy, fontWeight: 'bold', fontSize: 16 }
});