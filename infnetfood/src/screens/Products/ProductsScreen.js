import { View, Text, FlatList, Image, TouchableOpacity } from 'react-native';
import { styles } from './ProductsStyles';
import { PRODUCTS } from '../../data/products';
import { useTheme } from '../../context/ThemeContext';

export default function ProductsScreen({ route, navigation }) {
  const { categoryId, categoryTitle } = route.params;
  const { colors } = useTheme();
  const filteredProducts = PRODUCTS.filter(item => item.categoryId === categoryId);

  return (
    <View style={[styles.container, { backgroundColor: colors.bg }]}>
      <Text style={[styles.headerTitle, { color: colors.text }]}>{categoryTitle}</Text>
      
      <FlatList
        data={filteredProducts}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]} 
            onPress={() => navigation.navigate('Details', { product: item })}
          >
            <Image source={{ uri: item.image }} style={styles.productImage} />
            <View style={styles.info}>
              <Text style={[styles.productTitle, { color: colors.text }]}>{item.title}</Text>
              <Text style={[styles.productPrice, { color: colors.text }]}>R$ {item.price.toFixed(2)}</Text>
            </View>
          </TouchableOpacity>
        )}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}