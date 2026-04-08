import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { ThemeProvider, useTheme } from './src/context/ThemeContext';
import { AuthProvider, useAuth } from './src/context/AuthContext';
import { CartProvider } from './src/context/CartContext';
import LoginScreen from './src/screens/Login/LoginScreen';
import HomeScreen from './src/screens/Home/HomeScreen';
import ProductsScreen from './src/screens/Products/ProductsScreen';
import DetailsScreen from './src/screens/Details/DetailsScreen';
import CartScreen from './src/screens/Cart/CartScreen';
import ProfileScreen from './src/screens/Profile/ProfileScreen';
import CheckoutScreen from './src/screens/Checkout/CheckoutScreen';
import MapScreen from './src/screens/Map/MapScreen';
import RestaurantDetailsScreen from './src/screens/RestaurantDetails/RestaurantDetailsScreen';
import SettingsScreen from './src/screens/Settings/SettingsScreen';
import OrdersScreen from './src/screens/Orders/OrdersScreen';
import * as Notifications from 'expo-notifications';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

const Stack = createNativeStackNavigator();

function RootNavigation() {
  const { isLoggedIn, loading } = useAuth();
  const { isDark, colors } = useTheme();

  if (loading) return null;

  return (
    <>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      
      <Stack.Navigator 
        screenOptions={{ 
          contentStyle: { backgroundColor: colors.bg },
          headerStyle: { 
            backgroundColor: isDark ? '#1A1A1A' : '#1B365D' 
          }, 
          headerTintColor: '#F5E6BE', 
          headerTitleStyle: { fontWeight: 'bold' },
        }}
      >
        {isLoggedIn ? (
          <>
            <Stack.Screen name="Home" component={HomeScreen} options={{ headerShown: false }} />
            
            <Stack.Screen 
              name="Products" 
              component={ProductsScreen} 
              options={({ route }) => ({ title: route.params?.categoryTitle || 'Produtos' })} 
            />
            
            <Stack.Screen name="Details" component={DetailsScreen} options={{ title: 'Prato' }} />
            <Stack.Screen name="Cart" component={CartScreen} options={{ title: 'Carrinho' }} />
            <Stack.Screen name="Checkout" component={CheckoutScreen} options={{ title: 'Pagamento' }} />
            <Stack.Screen name="Map" component={MapScreen} options={{ title: 'Unidades Centro RJ' }} />
            <Stack.Screen name="RestaurantDetails" component={RestaurantDetailsScreen} options={{ title: 'Sobre a Unidade' }} />
            <Stack.Screen name="Orders" component={OrdersScreen} options={{ title: 'Meus Pedidos' }} />           
            <Stack.Screen name="Profile" component={ProfileScreen} options={{ title: 'Meu Perfil' }} />
            <Stack.Screen name="Settings" component={SettingsScreen} options={{ title: 'Configurações' }} />
          </>
        ) : (
          <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
        )}
      </Stack.Navigator>
    </>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <CartProvider>
          <NavigationContainer>
            <RootNavigation />
          </NavigationContainer>
        </CartProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}