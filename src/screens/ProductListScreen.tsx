import React from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Image,
  Alert,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { addToCart } from '../store/cartSlice';
import { Product, RootState } from '../store/index';

type RootStackParamList = {
  ProductDetail: { product: Product };
  Main: undefined;
};

type ProductListScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Main'>;

const sampleProducts: Product[] = [
  {
    id: 1,
    name: 'Laptop Pro',
    price: 999.99,
    description: 'High-performance laptop with 16GB RAM and 512GB SSD',
    image: 'https://via.placeholder.com/150/3498db/ffffff?text=Laptop',
    category: 'Electronics',
  },
  {
    id: 2,
    name: 'Wireless Headphones',
    price: 199.99,
    description: 'Premium noise-cancelling wireless headphones',
    image: 'https://via.placeholder.com/150/e74c3c/ffffff?text=Headphones',
    category: 'Audio',
  },
  {
    id: 3,
    name: 'Smart Watch',
    price: 299.99,
    description: 'Fitness tracking smartwatch with heart rate monitor',
    image: 'https://via.placeholder.com/150/2ecc71/ffffff?text=Watch',
    category: 'Wearables',
  },
  {
    id: 4,
    name: '4K Webcam',
    price: 149.99,
    description: 'Professional 4K webcam for streaming and video calls',
    image: 'https://via.placeholder.com/150/f39c12/ffffff?text=Webcam',
    category: 'Electronics',
  },
  {
    id: 5,
    name: 'Mechanical Keyboard',
    price: 129.99,
    description: 'RGB mechanical keyboard with blue switches',
    image: 'https://via.placeholder.com/150/9b59b6/ffffff?text=Keyboard',
    category: 'Accessories',
  },
  {
    id: 6,
    name: 'Gaming Mouse',
    price: 79.99,
    description: 'High-precision gaming mouse with customizable DPI',
    image: 'https://via.placeholder.com/150/1abc9c/ffffff?text=Mouse',
    category: 'Accessories',
  },
];

const ProductListScreen = () => {
  const dispatch = useDispatch();
  const navigation = useNavigation<ProductListScreenNavigationProp>();
  const cartItems = useSelector((state: RootState) => state.cart.items);

  const handleAddToCart = (product: Product) => {
    dispatch(addToCart(product));
    Alert.alert('Success', `${product.name} added to cart!`);
  };

  const handleProductPress = (product: Product) => {
    navigation.navigate('ProductDetail', { product });
  };

  const renderProduct = ({ item }: { item: Product }) => {
    const isInCart = cartItems.some(cartItem => cartItem.id === item.id);
    
    return (
      <TouchableOpacity 
        style={styles.productCard}
        onPress={() => handleProductPress(item)}
      >
        <Image source={{ uri: item.image }} style={styles.productImage} />
        <View style={styles.productInfo}>
          <Text style={styles.productName}>{item.name}</Text>
          <Text style={styles.productCategory}>{item.category}</Text>
          <Text style={styles.productPrice}>${item.price.toFixed(2)}</Text>
          <TouchableOpacity
            style={[styles.addToCartButton, isInCart && styles.inCartButton]}
            onPress={(e) => {
              e.stopPropagation();
              handleAddToCart(item);
            }}
          >
            <Text style={styles.addToCartText}>
              {isInCart ? 'In Cart' : 'Add to Cart'}
            </Text>
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Products</Text>
        <Text style={styles.headerSubtitle}>Browse our collection</Text>
      </View>
      <FlatList
        data={sampleProducts}
        renderItem={renderProduct}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.productList}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    backgroundColor: '#3498db',
    padding: 20,
    paddingTop: 40,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 5,
  },
  headerSubtitle: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  productList: {
    padding: 16,
  },
  productCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
    overflow: 'hidden',
  },
  productImage: {
    width: '100%',
    height: 200,
    resizeMode: 'cover',
  },
  productInfo: {
    padding: 16,
  },
  productName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 4,
  },
  productCategory: {
    fontSize: 14,
    color: '#7f8c8d',
    marginBottom: 8,
  },
  productPrice: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#27ae60',
    marginBottom: 12,
  },
  addToCartButton: {
    backgroundColor: '#3498db',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
  },
  inCartButton: {
    backgroundColor: '#27ae60',
  },
  addToCartText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default ProductListScreen;
