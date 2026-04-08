import { View, Text, Switch, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { styles } from './SettingsStyles';
import { useTheme } from '../../context/ThemeContext';

export default function SettingsScreen() {
  const { isDark, toggleTheme, colors } = useTheme();

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.bg }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>Configurações</Text>
        <Text style={[styles.subtitle, { color: colors.subText }]}>Personalize sua experiência</Text>
      </View>

      <View style={styles.section}>
        <Text style={[styles.sectionLabel, { color: colors.text }]}>Aparência</Text>
        
        <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <View style={styles.settingRow}>
            <View style={styles.iconInfo}>
              <Ionicons name={isDark ? "moon" : "sunny"} size={22} color={colors.text} />
              <Text style={[styles.settingText, { color: colors.text }]}>Modo Escuro</Text>
            </View>
            <Switch
              trackColor={{ false: '#DDD', true: '#27AE60' }}
              thumbColor={isDark ? colors.butter : '#f4f3f4'}
              onValueChange={toggleTheme}
              value={isDark}
            />
          </View>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={[styles.sectionLabel, { color: colors.text }]}>Preferências</Text>
        <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <TouchableOpacity style={styles.settingRow}>
            <View style={styles.iconInfo}>
              <Ionicons name="notifications-outline" size={22} color={colors.text} />
              <Text style={[styles.settingText, { color: colors.text }]}>Notificações Push</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={colors.subText} />
          </TouchableOpacity>
        </View>
      </View>

      <Text style={[styles.footerVersion, { color: colors.subText }]}>InfnetFood Premium • Versão 1.0.4</Text>
    </ScrollView>
  );
}