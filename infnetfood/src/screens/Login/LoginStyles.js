import { StyleSheet } from 'react-native';
import { colors } from '../../styles/theme';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1B365D',
    paddingHorizontal: 40,
    justifyContent: 'center',
  },
  brandContainer: {
    marginBottom: 60,
  },
  brandName: {
    fontSize: 34,
    fontWeight: '900',
    color: '#FFFFFF', 
    letterSpacing: -1.5,
  },
  brandDot: {
    color: '#FFF4CC',
  },
  tagline: {
    fontSize: 14,
    color: '#FFFFFF', 
    opacity: 0.5,    
    marginTop: 5,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  form: {
    width: '100%',
  },
  inputLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#FFFFFF', 
    marginBottom: 8,
    textTransform: 'uppercase',
    opacity: 0.8,
  },
  inputWrapper: {
    backgroundColor: '#FFFFFF', 
    borderRadius: 12,
    paddingHorizontal: 20,
    height: 55,
    marginBottom: 20,
    justifyContent: 'center',
  },
  input: {
    fontSize: 16,
    color: '#1B365D', 
  },
  loginBtn: {
    backgroundColor: '#FFF4CC', 
    height: 55,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
    elevation: 4,
  },
  loginBtnText: {
    color: '#1B365D', 
    fontSize: 15,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  footerText: {
    textAlign: 'center',
    marginTop: 30,
    fontSize: 11,
    color: '#FFFFFF', 
    opacity: 0.3,
  }
});