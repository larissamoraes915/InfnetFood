import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  ScrollView, 
  Modal, 
  Alert, 
  ActivityIndicator 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { styles } from './CheckoutStyles';
import { useCart } from '../../context/CartContext';
import { useTheme } from '../../context/ThemeContext';
import * as Notifications from 'expo-notifications';

export default function CheckoutScreen({ navigation }) {
  const { cartItems, totalValue, clearCart } = useCart();
  const { isDark, colors } = useTheme();
  
  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [coupon, setCoupon] = useState('');
  const [discount, setDiscount] = useState(0);

  const [address, setAddress] = useState({
    cep: '',
    street: '',
    number: '',
    neighborhood: '',
    city: 'Rio de Janeiro'
  });

  const handleCepSearch = async (cep) => {
    const cleanedCep = cep.replace(/\D/g, '');
    setAddress({ ...address, cep: cleanedCep });

    if (cleanedCep.length === 8) {
      setLoading(true);
      try {
        const response = await fetch(`https://viacep.com.br/ws/${cleanedCep}/json/`);
        const data = await response.json();
        if (data.erro) {
          Alert.alert("Erro", "CEP não encontrado.");
        } else {
          setAddress({
            ...address,
            cep: cleanedCep,
            street: data.logradouro,
            neighborhood: data.bairro,
            city: data.localidade
          });
        }
      } catch (error) {
        Alert.alert("Erro", "Falha ao conectar com o serviço de CEP.");
      } finally {
        setLoading(false);
      }
    }
  };

  const applyCoupon = () => {
    if (coupon.toUpperCase() === 'INFNET20') {
      setDiscount(totalValue * 0.20);
      Alert.alert("Sucesso", "Cupom de 20% aplicado com sucesso!");
    } else {
      setDiscount(0);
      Alert.alert("Aviso", "Cupom inválido ou expirado.");
    }
  };

  const finalTotal = totalValue - discount;

  const handleFinishOrder = async () => {
    if (!address.street || !address.number) {
      Alert.alert("Erro", "Por favor, preencha o endereço completo.");
      return;
    }

    try {
      await Notifications.scheduleNotificationAsync({
        content: { 
          title: "Pedido Confirmado!", 
          body: `Obrigado! Seu pedido já está sendo preparado.`, 
          sound: true,
        },
        trigger: null, 
      });

      setShowSuccess(true);
    } catch (error) {
      console.log("Erro ao enviar notificação:", error);
      setShowSuccess(true); 
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        
        <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.cardTitle, { color: colors.text }]}>Resumo do Pedido</Text>
          {cartItems.map((item) => (
            <View key={item.id} style={styles.itemRow}>
              <Text style={{ color: colors.subText }}>{item.quantity}x {item.title}</Text>
              <Text style={{ fontWeight: 'bold', color: colors.text }}>R$ {(item.price * item.quantity).toFixed(2)}</Text>
            </View>
          ))}
          <View style={[styles.divider, { backgroundColor: colors.border }]} />
          {discount > 0 && (
            <View style={styles.itemRow}>
              <Text style={{ color: '#27AE60', fontWeight: 'bold' }}>Desconto Aplicado</Text>
              <Text style={{ color: '#27AE60', fontWeight: 'bold' }}>- R$ {discount.toFixed(2)}</Text>
            </View>
          )}
          <View style={styles.itemRow}>
            <Text style={[styles.totalLabel, { color: colors.text }]}>Total a Pagar</Text>
            <Text style={[styles.totalValue, { color: colors.text }]}>R$ {finalTotal.toFixed(2)}</Text>
          </View>
        </View>

        <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.cardTitle, { color: colors.text }]}>Possui um Cupom?</Text>
          <View style={styles.couponRow}>
            <TextInput 
              style={[styles.input, { flex: 1, marginBottom: 0, color: colors.text, borderColor: colors.border }]} 
              placeholder="Ex: INF10" 
              placeholderTextColor={isDark ? "#555" : "#CCC"}
              value={coupon} 
              onChangeText={setCoupon} 
              autoCapitalize="characters"
            />
            <TouchableOpacity style={styles.couponBtn} onPress={applyCoupon}>
              <Text style={styles.couponBtnText}>Aplicar</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.cardTitle, { color: colors.text }]}>Endereço de Entrega</Text>
          
          <View style={styles.row}>
            <View style={{ flex: 1 }}>
              <Text style={[styles.inputLabel, { color: colors.subText }]}>CEP</Text>
              <TextInput 
                style={[styles.input, { color: colors.text, borderColor: colors.border }]}
                placeholder="00000000"
                placeholderTextColor={isDark ? "#555" : "#CCC"}
                keyboardType="numeric"
                maxLength={8}
                value={address.cep}
                onChangeText={handleCepSearch}
              />
            </View>
            {loading && <ActivityIndicator color="#1B365D" style={{ marginLeft: 15, marginTop: 25 }} />}
          </View>

          <Text style={[styles.inputLabel, { color: colors.subText }]}>Rua / Logradouro</Text>
          <TextInput 
            style={[styles.input, { color: colors.text, borderColor: colors.border }]}
            value={address.street}
            onChangeText={(t) => setAddress({...address, street: t})}
          />

          <View style={styles.row}>
            <View style={{ flex: 1, marginRight: 10 }}>
              <Text style={[styles.inputLabel, { color: colors.subText }]}>Número</Text>
              <TextInput 
                style={[styles.input, { color: colors.text, borderColor: colors.border }]}
                keyboardType="numeric"
                value={address.number}
                onChangeText={(t) => setAddress({...address, number: t})}
              />
            </View>
            <View style={{ flex: 2 }}>
              <Text style={[styles.inputLabel, { color: colors.subText }]}>Bairro</Text>
              <TextInput 
                style={[styles.input, { color: colors.text, borderColor: colors.border }]}
                value={address.neighborhood}
                onChangeText={(t) => setAddress({...address, neighborhood: t})}
              />
            </View>
          </View>
        </View>

        <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.cardTitle, { color: colors.text }]}>Método de Pagamento</Text>
          <TouchableOpacity 
            style={[styles.paymentOption, paymentMethod === 'card' && { borderColor: '#27AE60' }]} 
            onPress={() => setPaymentMethod('card')}
          >
            <Ionicons name="card-outline" size={22} color={paymentMethod === 'card' ? '#27AE60' : colors.text} />
            <Text style={{ marginLeft: 10, color: colors.text }}>Cartão de Crédito</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.paymentOption, paymentMethod === 'pix' && { borderColor: '#27AE60' }, { marginTop: 10 }]} 
            onPress={() => setPaymentMethod('pix')}
          >
            <Ionicons name="qr-code-outline" size={22} color={paymentMethod === 'pix' ? '#27AE60' : colors.text} />
            <Text style={{ marginLeft: 10, color: colors.text }}>PIX</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.mainButton} onPress={handleFinishOrder}>
          <Text style={styles.mainButtonText}>Finalizar Pedido</Text>
        </TouchableOpacity>

      </ScrollView>

      <Modal visible={showSuccess} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { backgroundColor: isDark ? '#1E1E1E' : '#FFF' }]}>
            <Ionicons name="checkmark-circle" size={80} color="#27AE60" />
            <Text style={[styles.modalTitle, { color: colors.text }]}>Sucesso!</Text>
            <Text style={{ textAlign: 'center', color: colors.subText, marginBottom: 20 }}>
              Seu pedido foi recebido e já está sendo preparado.
            </Text>
            <TouchableOpacity 
              style={styles.modalBtn} 
              onPress={() => { setShowSuccess(false); clearCart(); navigation.navigate('Home'); }}
            >
              <Text style={styles.modalBtnText}>Voltar para Home</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}