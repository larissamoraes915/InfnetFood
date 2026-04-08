import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  Alert, 
  KeyboardAvoidingView, 
  Platform 
} from 'react-native';
import { useAuth } from '../../context/AuthContext';
import { styles } from './LoginStyles';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();

  const handleLogin = () => {
    if (!email.trim() || !password.trim()) {
      Alert.alert(
        "Campos Obrigatórios", 
        "Por favor, preencha o e-mail e a senha para acessar sua conta."
      );
      return; 
    }

    login(email, password);
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <View style={styles.brandContainer}>
        <Text style={styles.brandName}>
          InfnetFood<Text style={styles.brandDot}>.</Text>
        </Text>
        <Text style={styles.tagline}>O sabor do Centro do Rio</Text>
      </View>

      <View style={styles.form}>
        <Text style={styles.inputLabel}>E-mail</Text>
        <View style={styles.inputWrapper}>
          <TextInput
            style={styles.input}
            placeholder="exemplo@exemplo.com"
            placeholderTextColor="#1B365D60"
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={setEmail}
          />
        </View>

        <Text style={styles.inputLabel}>Senha</Text>
        <View style={styles.inputWrapper}>
          <TextInput
            style={styles.input}
            placeholder="********"
            placeholderTextColor="#1B365D60"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />
        </View>

        <TouchableOpacity 
          style={styles.loginBtn} 
          onPress={handleLogin}
          activeOpacity={0.8}
        >
          <Text style={styles.loginBtnText}>Entrar</Text>
        </TouchableOpacity>

        <Text style={styles.footerText}>
          InfnetFood App © 2026 - Versão Final AT
        </Text>
      </View>
    </KeyboardAvoidingView>
  );
}