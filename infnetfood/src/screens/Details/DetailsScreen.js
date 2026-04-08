import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { styles } from './DetailsStyles';
import { useCart } from '../../context/CartContext';
import { useTheme } from '../../context/ThemeContext';

export default function DetailsScreen({ route, navigation }) {
  const { product } = route.params;
  const { addToCart } = useCart();
  const { colors } = useTheme();
  
  const [quantity, setQuantity] = useState(1);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    
    Alert.alert(
      "Item Adicionado",
      "Deseja finalizar o pedido ou continuar escolhendo outros pratos?",
      [
        {
          text: "Continuar Comprando",
          onPress: () => navigation.navigate('Home'),
          style: "cancel"
        },
        {
          text: "Ir para o Carrinho",
          onPress: () => navigation.navigate('Cart') 
        }
      ]
    );
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.bg }]} bounces={false}>
      <Image source={{ uri: product.image }} style={styles.image} />
      
      <View style={[styles.content, { backgroundColor: colors.bg }]}>
        <Text style={[styles.title, { color: colors.text }]}>{product.title}</Text>
        <Text style={[styles.description, { color: colors.subText }]}>{product.description}</Text>
        <Text style={[styles.price, { color: colors.text }]}>R$ {product.price.toFixed(2)}</Text>
        
        <View style={styles.stepper}>
          <TouchableOpacity onPress={() => setQuantity(Math.max(1, quantity - 1))}>
            <Ionicons name="remove-circle-outline" size={40} color={colors.text} />
          </TouchableOpacity>
          <Text style={[styles.quantityText, { color: colors.text }]}>{quantity}</Text>
          <TouchableOpacity onPress={() => setQuantity(quantity + 1)}>
            <Ionicons name="add-circle" size={40} color={colors.text} />
          </TouchableOpacity>
        </View>

        <TouchableOpacity 
          style={[styles.cartButton, { backgroundColor: colors.primary }]} 
          onPress={handleAddToCart}
        >
          <Text style={[styles.cartButtonText, { color: colors.butter || '#FFF' }]}>
            Adicionar ao Carrinho
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}