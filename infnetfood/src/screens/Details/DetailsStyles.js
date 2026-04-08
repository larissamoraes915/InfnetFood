import { StyleSheet, Dimensions } from 'react-native';

export const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFDF5' },
  image: { width: '100%', height: 350 },
  content: {
    flex: 1,
    backgroundColor: '#FFFDF5',
    borderTopLeftRadius: 35,
    borderTopRightRadius: 35,
    marginTop: -35,
    padding: 30,
    alignItems: 'flex-start',
  },
  title: { fontSize: 26, fontWeight: 'bold', color: '#1B365D', marginBottom: 10 },
  description: { fontSize: 15, color: '#888', lineHeight: 22, marginBottom: 20 },
  price: { fontSize: 22, fontWeight: 'bold', color: '#1B365D', marginBottom: 30 },
  stepper: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    alignSelf: 'center', 
    marginBottom: 30 
  },
  quantityText: { fontSize: 20, fontWeight: 'bold', marginHorizontal: 20, color: '#1B365D' },
  cartButton: {
    backgroundColor: '#1B365D',
    width: '100%',
    height: 60,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cartButtonText: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
});