import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 25 },
  header: { marginTop: 60, marginBottom: 40 },
  title: { fontSize: 32, fontWeight: '900', letterSpacing: -1 },
  subtitle: { fontSize: 16, marginTop: 5, opacity: 0.8 },
  section: { marginBottom: 30 },
  sectionLabel: { 
    fontSize: 12, 
    fontWeight: '800', 
    textTransform: 'uppercase', 
    letterSpacing: 1.5, 
    marginBottom: 15,
    opacity: 0.6 
  },
  card: { 
    borderRadius: 20, 
    padding: 20, 
    borderWidth: 1,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
  },
  settingRow: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center' 
  },
  iconInfo: { flexDirection: 'row', alignItems: 'center' },
  settingText: { fontSize: 16, fontWeight: '600', marginLeft: 15 },
  footerVersion: { 
    textAlign: 'center', 
    fontSize: 12, 
    color: '#999', 
    marginTop: 20, 
    marginBottom: 40 
  }
});