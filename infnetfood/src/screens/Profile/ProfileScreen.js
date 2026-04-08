import { View, Text, TouchableOpacity, SafeAreaView, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { styles } from './ProfileStyles';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';

export default function ProfileScreen({ navigation }) {
  const { user, logout } = useAuth();
  const { isDark, colors } = useTheme();

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.bg }]}>
      <ScrollView contentContainerStyle={styles.content}>
        
        <View style={styles.header}>
          <View style={[styles.avatarContainer, { backgroundColor: isDark ? '#333' : '#F0F0F0' }]}>
            <Ionicons name="person" size={60} color={isDark ? '#F5E6BE' : '#1B365D'} />
          </View>
          <Text style={[styles.userName, { color: colors.text }]}>{user?.name || 'Otavio Valim'}</Text>
          <Text style={[styles.userEmail, { color: colors.subText }]}>{user?.email || 'otavio@infnet.edu.br'}</Text>
        </View>
        <View style={styles.menuContainer}>
          
          <TouchableOpacity 
            style={[styles.menuItem, { backgroundColor: colors.card, borderColor: colors.border }]}
            onPress={() => navigation.navigate('Orders')} 
          >
            <View style={styles.menuItemLeft}>
              <View style={[styles.iconBox, { backgroundColor: 'rgba(39, 174, 96, 0.1)' }]}>
                <Ionicons name="receipt-outline" size={22} color="#27AE60" />
              </View>
              <Text style={[styles.menuItemText, { color: colors.text }]}>Meus Pedidos</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={colors.subText} />
          </TouchableOpacity>

          <TouchableOpacity style={[styles.menuItem, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <View style={styles.menuItemLeft}>
              <View style={[styles.iconBox, { backgroundColor: 'rgba(27, 54, 93, 0.1)' }]}>
                <Ionicons name="location-outline" size={22} color="#1B365D" />
              </View>
              <Text style={[styles.menuItemText, { color: colors.text }]}>Endereços Salvos</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={colors.subText} />
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.menuItem, { backgroundColor: colors.card, borderColor: colors.border }]}
            onPress={() => navigation.navigate('Settings')}
          >
            <View style={styles.menuItemLeft}>
              <View style={[styles.iconBox, { backgroundColor: 'rgba(153, 153, 153, 0.1)' }]}>
                <Ionicons name="settings-outline" size={22} color="#999" />
              </View>
              <Text style={[styles.menuItemText, { color: colors.text }]}>Configurações</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={colors.subText} />
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
          <Ionicons name="log-out-outline" size={20} color="#E74C3C" />
          <Text style={styles.logoutBtnText}>Sair da Conta</Text>
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
}