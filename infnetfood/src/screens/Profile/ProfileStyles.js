import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 25, alignItems: 'center' },
  header: { alignItems: 'center', marginBottom: 40 },
  avatarContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },
  userName: { fontSize: 22, fontWeight: '900' },
  userEmail: { fontSize: 14, marginTop: 4 },
  menuContainer: { width: '100%', marginBottom: 30 },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 18,
    borderRadius: 20,
    borderWidth: 1,
    marginBottom: 12,
  },
  menuItemLeft: { flexDirection: 'row', alignItems: 'center' },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  menuItemText: { fontSize: 16, fontWeight: 'bold' },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
  },
  logoutBtnText: {
    color: '#E74C3C',
    fontWeight: 'bold',
    marginLeft: 10,
    fontSize: 16,
  }
});