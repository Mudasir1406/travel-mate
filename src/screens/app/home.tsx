import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { HomeScreenProps } from '../../types/navigation-types.types';

const Home: React.FunctionComponent<HomeScreenProps> = ({
  navigation,
  route,
}) => {
  return (
    <View>
      <Text>Home</Text>
    </View>
  );
};

export default Home;

const styles = StyleSheet.create({});
