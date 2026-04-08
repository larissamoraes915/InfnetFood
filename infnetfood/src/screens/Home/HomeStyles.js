import { StyleSheet, Platform } from 'react-native';

export const styles = StyleSheet.create({
  safeArea: { flex: 1, paddingTop: Platform.OS === 'android' ? 40 : 0 },
  header: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: 20, paddingVertical: 15, borderBottomLeftRadius: 30, borderBottomRightRadius: 30,
    elevation: 4, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 5,
  },
  welcomeText: { fontSize: 18, fontWeight: '900' },
  headerActions: { flexDirection: 'row', alignItems: 'center' },
  iconBtn: { padding: 5 },
  badge: {
    position: 'absolute', top: -5, right: -5, backgroundColor: '#E74C3C',
    borderRadius: 10, width: 16, height: 16, justifyContent: 'center', alignItems: 'center',
  },
  badgeText: { color: '#FFF', fontSize: 9, fontWeight: 'bold' },
  container: { padding: 20 },
  banner: {
    backgroundColor: '#1B365D', borderRadius: 25, padding: 25,
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20,
  },
  bannerTitle: { color: '#F5E6BE', fontSize: 18, fontWeight: '900' },
  bannerSubtitle: { color: '#FFF', fontSize: 13, opacity: 0.8 },
  
  mapCard: {
    borderRadius: 25, padding: 20, marginBottom: 25,
    borderWidth: 1, elevation: 2, shadowColor: '#000', shadowOpacity: 0.03,
  },
  mapCardContent: { flexDirection: 'row', alignItems: 'center' },
  mapCardTitle: { fontSize: 17, fontWeight: '900' },
  mapBadge: { 
    backgroundColor: '#27AE60', paddingHorizontal: 10, paddingVertical: 4, 
    borderRadius: 8, alignSelf: 'flex-start', marginTop: 8
  },
  mapBadgeText: { color: '#FFF', fontSize: 11, fontWeight: 'bold' },
  
  sectionTitle: { fontSize: 19, fontWeight: '900', marginBottom: 15 },
  categoryCard: {
    borderRadius: 20, flexDirection: 'row', alignItems: 'center',
    padding: 12, marginBottom: 10, borderWidth: 1,
  },
  iconCircle: {
    width: 45, height: 45, borderRadius: 12,
    justifyContent: 'center', alignItems: 'center', marginRight: 15,
  },
  categoryTitle: { fontSize: 15, fontWeight: 'bold' },
});