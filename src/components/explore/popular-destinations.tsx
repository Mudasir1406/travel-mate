import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  ActivityIndicator,
} from 'react-native';
import React from 'react';
import Heading from '../ui/heading';
import DestinationCard from './destination-card';
import { theme } from '../../theme';

type IProps = {
  heading?: string;
  data: {
    image: any;
    cityName: string;
    country: string;
  }[];
  loading?: boolean;
};

const PopularDestinations: React.FunctionComponent<IProps> = ({
  heading,
  data,
  loading = false,
}) => {
  return (
    <View style={styles.container}>
      <Heading title={heading || 'Popular Destinations'} />
      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={theme.primary} />
        </View>
      ) : (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {data.map((destination, index) => (
            <DestinationCard
              key={index}
              source={destination.image}
              destinationName={destination.cityName}
              countryName={destination.country}
            />
          ))}
        </ScrollView>
      )}
    </View>
  );
};

export default PopularDestinations;

const styles = StyleSheet.create({
  container: {
    marginVertical: 16,
  },
  scrollContent: {
    marginTop: 10,
  },
  loadingContainer: {
    height: 200,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },
});
