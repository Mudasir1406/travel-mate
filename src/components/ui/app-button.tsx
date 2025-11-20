import React from 'react';
import { theme } from '../../theme';
import {
  Button,
  Image,
  StyleSheet,
  Text,
  TextStyle,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import { fontStyles } from '../../constants/fonts';
import { Icon } from 'react-native-vector-icons/Icon';
import images from '../../constants/images';

interface IProps {
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline';
  disabled?: boolean;
  style?: ViewStyle;
  title: string;
  uri?: string;
}
const varientStyles: Record<'primary' | 'secondary' | 'outline', ViewStyle> = {
  primary: {
    backgroundColor: theme.primary,
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 20,
    marginTop: 16,
    shadowColor: theme.primary,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
  },
  secondary: {
    backgroundColor: theme.dangerLight,
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 20,
    marginTop: 16,
  },
  outline: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: theme.border,
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 20,
    marginTop: 16,
  },
};
const varientTextStyles: Record<
  'primary' | 'secondary' | 'outline',
  TextStyle
> = {
  primary: {
    borderRadius: 8,
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 16,
    color: theme.white,
    ...fontStyles.bold,
  },
  secondary: {
    borderRadius: 8,
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 16,
    color: theme.danger,
    ...fontStyles.bold,
  },
  outline: {
    borderRadius: 8,
    textAlign: 'center',
    fontSize: 16,
    color: theme.text,
    ...fontStyles.regular,
  },
};
const AppButton: React.FunctionComponent<IProps> = ({
  onPress,
  disabled = false,
  variant = 'primary',
  style = {},
  title,
  uri,
}) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.8}
      style={[varientStyles[variant], style]}
    >
      <View style={styles.buttonContent}>
        {variant === 'outline' && (
          <Image source={{ uri: uri }} style={{ width: 24, height: 24 }} />
        )}
        <Text style={varientTextStyles[variant]}>{title}</Text>
      </View>
    </TouchableOpacity>
  );
};

export default AppButton;

const styles = StyleSheet.create({
  buttonContent: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
});
