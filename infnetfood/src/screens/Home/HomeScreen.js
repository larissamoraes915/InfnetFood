import { 
  View, 
  Text, 
  TouchableOpacity, 
  ScrollView, 
  SafeAreaView, 
  FlatList 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { styles } from './HomeStyles';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { useTheme } from '../../context/ThemeContext';

const CATEGORIES = [
  { id: '1', title: 'Lanches', icon: 'fast-food-outline' },
  { id: '2', title: 'Bebidas', icon: 'beer-outline' },
  { id: '3', title: 'Sobremesas', icon: 'ice-cream-outline' },
  { id: '4', title: 'Fit', icon: 'barbell-outline' },     
  { id: '5', title: 'Vegana', icon: 'leaf-outline' },
  { id: '6', title: 'Pratos', icon: 'restaurant-outline' },
  { id: '7', title: 'Promo', icon: 'flash-outline' },
];

export default function HomeScreen({ navigation }) {
  const { user } = useAuth();
  const { cartItems } = useCart();
  const { isDark, colors } = useTheme();
  
  const cartBadgeCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const renderCategoryItem = ({ item }) => (
    <TouchableOpacity 
      style={[styles.categoryCard, { backgroundColor: colors.card, borderColor: colors.border }]}
      onPress={() => navigation.navigate('Products', { categoryId: item.id, categoryTitle: item.title })}
    >
      <View style={[styles.iconCircle, { backgroundColor: isDark ? '#333' : '#F8F9FB' }]}>
        <Ionicons name={item.icon} size={24} color={isDark ? '#F5E6BE' : '#1B365D'} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={[styles.categoryTitle, { color: colors.text }]}>{item.title}</Text>
        <Text style={{ color: colors.subText, fontSize: 11 }}>Ver cardápio</Text>
      </View>
      <Ionicons name="chevron-forward" size={18} color={colors.subText} />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.bg }]}>
      
      <View style={[styles.header, { backgroundColor: isDark ? '#1A1A1A' : '#FFF' }]}>
        <View>
          <Text style={[styles.welcomeText, { color: colors.text }]}>Olá, {user?.name}!</Text>
          <Text style={{ color: colors.subText, fontSize: 12 }}>Centro, Rio de Janeiro</Text>
        </View>

        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <TouchableOpacity onPress={() => navigation.navigate('Profile')}>
            <Ionicons name="person-circle-outline" size={28} color={colors.text} />
          </TouchableOpacity>
          <TouchableOpacity style={{ marginLeft: 12 }} onPress={() => navigation.navigate('Settings')}>
            <Ionicons name="settings-outline" size={24} color={colors.text} />
          </TouchableOpacity>
          <TouchableOpacity style={{ marginLeft: 12 }} onPress={() => navigation.navigate('Cart')}>
            <Ionicons name="cart-outline" size={24} color={colors.text} />
            {cartBadgeCount > 0 && (
              <View style={styles.badge}><Text style={styles.badgeText}>{cartBadgeCount}</Text></View>
            )}
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.container}>
          
          <View style={styles.banner}>
            <View>
              <Text style={styles.bannerTitle}>Cupom de Boas-vindas</Text>
              <Text style={styles.bannerSubtitle}>Use INFNET20 para 20% OFF</Text>
            </View>
            <Ionicons name="gift-outline" size={40} color="#F5E6BE" opacity={0.4} />
          </View>

          <TouchableOpacity 
            style={[styles.mapCard, { backgroundColor: colors.card, borderColor: colors.border }]}
            onPress={() => navigation.navigate('Map')}
          >
            <View style={styles.mapCardContent}>
              <View style={{ flex: 1 }}>
                <Text style={[styles.mapCardTitle, { color: colors.text }]}>Unidades Próximas</Text>
                <Text style={{ color: colors.subText, fontSize: 12 }}>Explore 10 restaurantes no Centro do Rio</Text>
                <View style={styles.mapBadge}>
                  <Text style={styles.mapBadgeText}>Ver no Mapa</Text>
                </View>
              </View>
              <Ionicons name="map" size={40} color={colors.accent} />
            </View>
          </TouchableOpacity>

          <Text style={[styles.sectionTitle, { color: colors.text }]}>Categorias</Text>
          
          <FlatList
            data={CATEGORIES}
            renderItem={renderCategoryItem}
            keyExtractor={item => item.id}
            scrollEnabled={false} 
            contentContainerStyle={styles.categoriesVerticalList}
          />

        </View>
      </ScrollView>
    </SafeAreaView>
  );
}