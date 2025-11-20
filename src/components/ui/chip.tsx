import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import { theme } from '../../theme';
import { fontStyles } from '../../constants/fonts';

type IProps = {
  isActive?: boolean;
  onPress?: () => void;
  value: string;
};

const Chip: React.FunctionComponent<IProps> = ({
  isActive,
  onPress,
  value,
}) => {
  return (
    <TouchableOpacity
      style={[styles.contanier, isActive ? styles.active : styles.inactive]}
      onPress={onPress}
    >
      <Text
        style={[
          styles.text,
          isActive ? styles.textActive : styles.textInactive,
        ]}
      >
        {value}
      </Text>
    </TouchableOpacity>
  );
};

export default Chip;

const styles = StyleSheet.create({
  contanier: {
    paddingHorizontal: 16,
    borderRadius: 20,
    paddingVertical: 8,
    marginRight: 10,
  },
  active: {
    backgroundColor: theme.primary,
  },
  inactive: {
    backgroundColor: theme.white,
    shadowColor: theme.black,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,

    elevation: 1,
  },
  text: {
    fontSize: 16,
    ...fontStyles.regular,
  },
  textActive: {
    color: theme.white,
  },
  textInactive: {
    color: theme.black,
  },
});
