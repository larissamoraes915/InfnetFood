import { View, Text, StyleSheet, Dimensions } from 'react-native';
import MapView, { Marker, Callout } from 'react-native-maps';

const RESTAURANTS = [
  { id: '1', name: 'InfnetFood Rosário', address: 'Rua do Rosário, 108', coords: { latitude: -22.9035, longitude: -43.1786 } },
  { id: '2', name: 'Sabor Praça XV', address: 'Praça XV de Novembro, 20', coords: { latitude: -22.9028, longitude: -43.1731 } },
  { id: '3', name: 'Ouvidor Gourmet', address: 'Rua do Ouvidor, 55', coords: { latitude: -22.9042, longitude: -43.1771 } },
  { id: '4', name: 'Carioca Grill', address: 'Largo da Carioca, 2', coords: { latitude: -22.9056, longitude: -43.1782 } },
  { id: '5', name: 'Rio Branco Bistrô', address: 'Av. Rio Branco, 250', coords: { latitude: -22.9039, longitude: -43.1798 } },
  { id: '6', name: 'Lapa Food', address: 'Rua da Lapa, 120', coords: { latitude: -22.9115, longitude: -43.1762 } },
  { id: '7', name: 'Botequim Rosário', address: 'Rua do Rosário, 150', coords: { latitude: -22.9032, longitude: -43.1791 } },
  { id: '8', name: 'Executivo Rosário', address: 'Rua do Rosário, 50', coords: { latitude: -22.9038, longitude: -43.1775 } },
  { id: '9', name: 'Café da Assembléia', address: 'Rua da Assembléia, 100', coords: { latitude: -22.9048, longitude: -43.1768 } },
  { id: '10', name: 'Quitanda Carioca', address: 'Rua da Quitanda, 30', coords: { latitude: -22.9025, longitude: -43.1755 } }
];

export default function MapScreen({ navigation }) {
  return (
    <View style={{ flex: 1 }}>
      <MapView
        style={{ width: '100%', height: '100%' }}
        initialRegion={{
          latitude: -22.9045, 
          longitude: -43.1775,
          latitudeDelta: 0.025, 
          longitudeDelta: 0.025,
        }}
      >
        {RESTAURANTS.map((place) => (
          <Marker 
            key={place.id} 
            coordinate={place.coords} 
            pinColor="#1B365D"
          >
            <Callout onPress={() => navigation.navigate('RestaurantDetails', { restaurant: place })}>
              <View style={{ padding: 10, width: 160 }}>
                <Text style={{ fontWeight: 'bold', color: '#1B365D' }}>{place.name}</Text>
                <Text style={{ fontSize: 11, color: '#27AE60', marginTop: 2 }}>Ver detalhes</Text>
              </View>
            </Callout>
          </Marker>
        ))}
      </MapView>
    </View>
  );
}