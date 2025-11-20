import React from 'react';
import { theme } from '../../theme';
import {
  KeyboardTypeOptions,
  StyleSheet,
  Text,
  TextInput,
  Touchable,
  TouchableOpacity,
  View,
} from 'react-native';
import { fontStyles } from '../../constants/fonts';
import Icon from 'react-native-vector-icons/MaterialIcons';
interface IProps {
  placeholder: string;
  value: string;
  onChange: React.Dispatch<React.SetStateAction<string>>;
  keyboardType?: KeyboardTypeOptions;
  icon?: string;
}

const AppInput: React.FunctionComponent<IProps> = ({
  placeholder,
  value,
  onChange,
  keyboardType = 'default',
}) => {
  const [secureTextEntry, setSecureTextEntry] = React.useState(
    placeholder === 'Password',
  );
  const toggleSecureTextEntry = () => {
    setSecureTextEntry(!secureTextEntry);
  };

  return (
    <View style={styles.inputContainer}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        <Text style={styles.inputText}>{placeholder}</Text>
        {placeholder === 'Password' && (
          <TouchableOpacity activeOpacity={0.8}>
            <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
          </TouchableOpacity>
        )}
      </View>

      <TextInput
        placeholder={placeholder}
        value={value}
        onChangeText={onChange}
        secureTextEntry={secureTextEntry}
        style={styles.input}
        keyboardType={keyboardType}
      />
      {placeholder === 'Password' && (
        <Icon
          name={secureTextEntry ? 'visibility-off' : 'visibility'}
          size={24}
          color={theme.text}
          onPress={toggleSecureTextEntry}
          style={{ position: 'absolute', right: 12, top: 45 }}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  input: {
    fontSize: 18,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderWidth: 1,
    borderColor: theme.border,
    borderRadius: 8,
    color: theme.text,
    ...fontStyles.regular,
  },
  inputContainer: {
    position: 'relative',
    marginTop: 16,
  },
  inputText: {
    fontSize: 16,
    color: theme.black,
    marginBottom: 8,
    ...fontStyles.medium,
  },
  forgotPasswordText: {
    fontSize: 16,
    color: theme.primary,
    ...fontStyles.regular,
    textDecorationLine: 'underline',
  },
});

export default AppInput;
