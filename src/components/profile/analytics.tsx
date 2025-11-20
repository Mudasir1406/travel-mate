import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import InfoCard from './info-card';

const Analytics = () => {
  const analyticsData = [
    { value: 12, title: 'Trips' },
    { value: 8, title: 'Countries' },
    { value: '12K', title: 'Kilometers' },
  ];
  return (
    <View style={styles.container}>
      {analyticsData.map((item, index) => (
        <InfoCard key={index} {...item} />
      ))}
    </View>
  );
};

export default Analytics;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 24,
  },
});
