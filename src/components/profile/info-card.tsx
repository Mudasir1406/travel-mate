import { Dimensions, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { theme } from '../../theme';
import { fontStyles } from '../../constants/fonts';

type IProps = {
  title: string;
  value: string | number;
};
const { width } = Dimensions.get('window');
const InfoCard: React.FC<IProps> = ({ title, value }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.value}>{value}</Text>
      <Text style={styles.title}>{title}</Text>
    </View>
  );
};

export default InfoCard;

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.white,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 8,
    width: Number(width - 64) / 3,
    borderWidth: 1,
    borderColor: theme.border,
  },
  value: {
    fontSize: 24,
    color: theme.black,
    ...fontStyles.bold,
  },
  title: {
    fontSize: 14,
    color: theme.icon,
    ...fontStyles.regular,
  },
});
