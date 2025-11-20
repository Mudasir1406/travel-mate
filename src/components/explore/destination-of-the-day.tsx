import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import BannerCarousel from '../ui/banner-carousel';
import { destinationsOfTheDay } from '../../mock/data';
import Heading from '../ui/heading';

type IProps = {};
const DestinationsOfTheDay: React.FunctionComponent<IProps> = () => {
  return (
    <View style={{ width: '100%' }}>
      <Heading title="Destinations of the Day" />
      <BannerCarousel carouselData={destinationsOfTheDay} />
    </View>
  );
};

export default DestinationsOfTheDay;

const styles = StyleSheet.create({});
