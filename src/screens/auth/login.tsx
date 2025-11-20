import { StyleSheet, Text, View } from 'react-native';
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { loginThunk } from '../../store/auth';
import { StoreDispatch, StoreState } from '../../store/redux-store';
import { theme } from '../../theme';
import { fontStyles } from '../../constants/fonts';
import AppButton from '../../components/ui/app-button';
import AppInput from '../../components/ui/app-input';
import Icon from 'react-native-vector-icons/MaterialIcons';
import Block from '../../components/ui/block';
import images from '../../constants/images';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const dispatch = useDispatch<StoreDispatch>();
  const { loading, error } = useSelector((state: StoreState) => state.auth);

  const handleLogin = async () => {
    try {
      // Dispatch login thunk
      await dispatch(
        loginThunk({
          email: email,
          password: password,
        }),
      ).unwrap();

      console.log('Login successful!');
    } catch (err) {
      console.error('Login failed:', err);
    }
  };

  return (
    <Block
      contentContainerStyle={styles.block}
      backgroundColor={theme.backgroundLight}
      withoutScroll={false}
    >
      <View style={styles.loginContainer}>
        <View style={styles.loginHeader}>
          <View style={styles.logoContainer}>
            <Icon name="travel-explore" size={40} color={theme.primary} />
            <Text style={styles.loginTitle}>TravelMate</Text>
          </View>
          <Text style={styles.loginWelcomeTitle}>Welcome Back!</Text>

          <Text style={styles.loginSubtitle}>
            Login to continue your journey
          </Text>
        </View>

        <View style={styles.loginCard}>
          <AppInput
            placeholder="Email"
            value={email}
            onChange={setEmail}
            keyboardType="email-address"
          />
          <AppInput
            placeholder="Password"
            value={password}
            onChange={setPassword}
            keyboardType="default"
          />

          {error && (
            <View style={styles.errorContainer}>
              <Text style={styles.errorText}>{error}</Text>
            </View>
          )}

          <AppButton
            title="Log In"
            onPress={handleLogin}
            disabled={!email || !password || loading}
          />
        </View>
        <View style={styles.orContainer}>
          <View style={styles.line} />
          <Text style={styles.orText}>OR</Text>
          <View style={styles.line} />
        </View>
        <AppButton
          title="Log in with Google"
          onPress={handleLogin}
          variant="outline"
          disabled={!email || !password || loading}
          uri={images.googleIconUrl}
        />
        <AppButton
          title="Log in with Facebook"
          onPress={handleLogin}
          variant="outline"
          disabled={!email || !password || loading}
          uri={images.facebookIconUrl}
        />
        <Text style={styles.bottomText}>
          Don't have an account?{' '}
          <Text style={styles.underLineText}>Sign Up</Text>
        </Text>
      </View>
    </Block>
  );
};

export default Login;

const styles = StyleSheet.create({
  block: { flex: 1 },
  loginContainer: {
    backgroundColor: theme.background,
    borderRadius: 16,
    shadowColor: theme.black,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.23,
    shadowRadius: 2.62,

    elevation: 4,
    marginHorizontal: '4%',
    marginVertical: '4%',
    padding: 28,
  },
  logoContainer: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 16,
  },
  loginScrollContent: {
    padding: 20,
  },
  loginHeader: {
    alignItems: 'center',
  },
  loginTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: theme.text,
    ...fontStyles.boldItalic,
  },
  loginWelcomeTitle: {
    fontSize: 36,
    fontWeight: 'bold',
    color: theme.text,
    ...fontStyles.boldItalic,
  },
  loginSubtitle: {
    fontSize: 16,
    color: theme.text,
    opacity: 0.9,
    marginTop: 8,
    ...fontStyles.regular,
  },
  loginCard: {
    width: '100%',
    alignSelf: 'center',
  },
  loginButton: {
    marginTop: 8,
  },
  errorContainer: {
    backgroundColor: '#fee',
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
  },
  errorText: {
    color: theme.danger,
    fontSize: 14,
    ...fontStyles.regular,
  },
  orContainer: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    marginVertical: 40,
  },
  line: {
    borderBottomWidth: 2,
    borderBottomColor: theme.border,
    width: '43%',
  },
  orText: {
    fontSize: 16,
    color: theme.textLight,
    ...fontStyles.regular,
  },
  bottomText: {
    fontSize: 16,
    color: theme.text,
    ...fontStyles.regular,
    textAlign: 'center',
    marginTop: 40,
  },
  underLineText: {
    fontSize: 16,
    color: theme.primary,
    ...fontStyles.regular,
    textDecorationLine: 'underline',
  },
});
