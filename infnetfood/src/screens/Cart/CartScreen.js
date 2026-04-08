import { View, Text, FlatList, Image, TouchableOpacity } from 'react-native';
import { useCart } from '../../context/CartContext';
import { styles } from './CartStyles';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../styles/theme';

export default function CartScreen({ navigation }) {
  const { cartItems, removeFromCart, totalValue } = useCart();

  if (cartItems.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Ionicons name="cart-outline" size={100} color="#DDD" />
        <Text style={styles.emptyText}>Seu carrinho está vazio.</Text>
        <TouchableOpacity style={styles.btnBack} onPress={() => navigation.navigate('Home')}>
          <Text style={styles.btnBackText}>Explorar o Menu</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={cartItems}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.itemCard}>
            <Image source={{ uri: item.image }} style={styles.itemImg} />
            <View style={styles.itemInfo}>
              <Text style={styles.itemTitle}>{item.title}</Text>
              <Text style={styles.itemSub}>{item.quantity}x • R$ {item.price.toFixed(2)}</Text>
            </View>
            <TouchableOpacity onPress={() => removeFromCart(item.id)}>
              <Ionicons name="trash-outline" size={22} color="#E74C3C" />
            </TouchableOpacity>
          </View>
        )}
        contentContainerStyle={{ paddingBottom: 20 }}
      />

      <View style={styles.footer}>
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Total:</Text>
          <Text style={styles.totalValue}>R$ {totalValue.toFixed(2)}</Text>
        </View>
        
        <TouchableOpacity 
          style={styles.btnFinish} 
          onPress={() => navigation.navigate('Checkout')}
        >
          <Text style={styles.btnFinishText}>Finalizar Pedido</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}