import { Image, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { fontStyles } from '../../constants/fonts';
import { theme } from '../../theme';

import images from '../../constants/images';
import Feather from 'react-native-vector-icons/Feather';
import RecentTripCard from './recent-trip-card';
const RecentTrips = () => {
  const recentTripData = [
    {
      image: images.newYorkCity,
      date: 'Jan 15 - Jan 22, 2024',
      city: 'New York City',
      country: 'USA',
    },

    {
      image: images.paris,
      date: 'Feb 10 - Feb 18, 2024',
      city: 'Paris',
      country: 'France',
    },

    {
      image: images.rome,
      date: 'Mar 05 - Mar 12, 2024',
      city: 'Rome',
      country: 'Italy',
    },
  ];
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Recent Trips</Text>
      {recentTripData.map((info, index) => (
        <RecentTripCard key={index} {...info} />
      ))}
    </View>
  );
};

export default RecentTrips;

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.white,
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: theme.border,
    marginTop: 16,
  },
  title: {
    fontSize: 18,
    marginBottom: 12,
    ...fontStyles.bold,
    color: theme.black,
  },
});
