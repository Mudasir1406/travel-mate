import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { fontStyles } from '../../constants/fonts';

type IProps = {
  title: string;
};

const Heading: React.FunctionComponent<IProps> = ({ title }) => {
  return <Text style={styles.text}>{title}</Text>;
};

export default Heading;

const styles = StyleSheet.create({
  text: {
    fontSize: 20,
    fontWeight: 'bold',
    ...fontStyles.bold,
  },
});
