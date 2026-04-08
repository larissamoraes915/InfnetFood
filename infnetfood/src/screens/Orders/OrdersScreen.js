import { View, Text, FlatList, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { styles } from './OrdersStyles';
import { useTheme } from '../../context/ThemeContext';

const ORDERS_MOCK = [
  {
    id: '301',
    date: '07/04/2026',
    status: 'Entregue',
    restaurant: 'InfnetFood - Unidade Rosário',
    total: 54.90,
    items: '1x Combo Burger Infnet, 1x Batata G'
  },
  {
    id: '302',
    date: '07/04/2026',
    status: 'Em preparo',
    restaurant: 'Botequim da Assembléia',
    total: 38.00,
    items: '1x Almoço Executivo, 1x Mate'
  },
  {
    id: '303',
    date: '06/04/2026',
    status: 'Cancelado',
    restaurant: 'Café Carioca Ouvidor',
    total: 15.50,
    items: '1x Pão na Chapa, 1x Pingado'
  },
  {
    id: '304',
    date: '05/04/2026',
    status: 'Entregue',
    restaurant: 'Sushi Centro Rio',
    total: 89.00,
    items: '1x Combinado 20 peças'
  }
];

export default function OrdersScreen() {
  const { colors } = useTheme();

  const renderOrderItem = ({ item }) => (
    <View style={[styles.orderCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <View style={styles.orderHeader}>
        <View style={styles.headerTextContainer}>
          <Text style={[styles.restaurantName, { color: colors.text }]} numberOfLines={1}>
            {item.restaurant}
          </Text>
          <Text style={[styles.orderDate, { color: colors.subText }]}>
            {item.date} • #{item.id}
          </Text>
        </View>

        <View style={[styles.statusBadge, 
          item.status === 'Entregue' ? styles.statusSuccess : 
          item.status === 'Em preparo' ? styles.statusWarning : styles.statusError
        ]}>
          <Text style={styles.statusText}>{item.status}</Text>
        </View>
      </View>

      <View style={[styles.divider, { backgroundColor: colors.border }]} />

      <Text style={[styles.orderItems, { color: colors.subText }]}>{item.items}</Text>
      
      <View style={styles.orderFooter}>
        <Text style={[styles.totalLabel, { color: colors.text }]}>Total:</Text>
        <Text style={[styles.totalValue, { color: colors.text }]}>R$ {item.total.toFixed(2)}</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.bg }]}>
      <Text style={[styles.screenTitle, { color: colors.text }]}>Histórico</Text>
      
      <FlatList
        data={ORDERS_MOCK}
        keyExtractor={(item) => item.id}
        renderItem={renderOrderItem}
        contentContainerStyle={styles.listPadding}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}