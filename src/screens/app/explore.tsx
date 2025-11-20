import { StyleSheet, Text, View } from 'react-native';
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { ExploreScreenProps } from '../../types/navigation-types.types';
import { StoreDispatch, StoreState } from '../../store/redux-store';
import { fetchPopularDestinationsThunk } from '../../store/data';
import SearchBar from '../../components/explore/search-bar';
import Block from '../../components/ui/block';
import { theme } from '../../theme';
import CategoriesList from '../../components/explore/categories-list';
import DestinationsOfTheDay from '../../components/explore/destination-of-the-day';
import PopularDestinations from '../../components/explore/popular-destinations';
import { recommandedDestinations } from '../../mock/data';

const Explore: React.FunctionComponent<ExploreScreenProps> = ({
  navigation,
  route,
}) => {
  const dispatch = useDispatch<StoreDispatch>();
  const { poupularDestinations, loading } = useSelector(
    (state: StoreState) => state.data,
  );

  useEffect(() => {
    dispatch(fetchPopularDestinationsThunk());
  }, [dispatch]);

  return (
    <Block
      contentContainerStyle={styles.contanier}
      backgroundColor={theme.background}
    >
      <SearchBar />
      <CategoriesList />
      <DestinationsOfTheDay />
      <PopularDestinations
        heading="Popular Destinations"
        data={poupularDestinations}
        loading={loading}
      />
      <PopularDestinations
        heading="Recommanded For You"
        data={recommandedDestinations}
      />
    </Block>
  );
};

export default Explore;

const styles = StyleSheet.create({
  contanier: {
    paddingHorizontal: 16,
  },
});
