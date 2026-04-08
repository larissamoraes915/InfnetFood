import { View, Text, Image, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { styles } from './RestaurantDetailsStyles';
import { useTheme } from '../../context/ThemeContext';

export default function RestaurantDetailsScreen({ route, navigation }) {
  const { restaurant } = route.params;
  const { isDark, colors } = useTheme();

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.bg }]}>
      <Image 
        source={{ uri: 'https://images.unsplash.com/photo-1517248135467-4c7ed9d421bb?w=800' }} 
        style={styles.coverImage} 
      />

      <View style={[styles.content, { backgroundColor: colors.bg }]}>
        <Text style={[styles.name, { color: colors.text }]}>{restaurant.name}</Text>
        
        <View style={styles.infoRow}>
          <Ionicons name="location" size={18} color="#E74C3C" />
          <Text style={[styles.address, { color: colors.subText }]}>
            {restaurant.address}
          </Text>
        </View>

        <View style={[styles.divider, { backgroundColor: colors.border }]} />

        <Text style={[styles.sectionTitle, { color: colors.text }]}>Destaque do Cardápio</Text>
        
        <View style={[styles.menuItemCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Image 
            source={{ uri: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400' }} 
            style={styles.itemImage} 
          />
          <View style={styles.itemInfo}>
            <Text style={[styles.itemTitle, { color: colors.text }]}>{restaurant.featuredItem || 'Prato do Dia'}</Text>
            <Text style={[styles.itemDescription, { color: colors.subText }]}>
              A melhor opção gastronômica no coração do Rio.
            </Text>
            <Text style={{ color: colors.accent, fontWeight: 'bold', marginTop: 5 }}>R$ 34,00</Text>
          </View>
        </View>

        <TouchableOpacity 
          style={[styles.orderButton, { backgroundColor: colors.primary }]}
          onPress={() => navigation.navigate('Home')}
        >
          <Text style={styles.orderButtonText}>Ver Cardápio Completo</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}