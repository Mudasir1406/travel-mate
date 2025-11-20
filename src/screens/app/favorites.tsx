import {
  StyleSheet,
  Text,
  View,
  ActivityIndicator,
  FlatList,
  ImageSourcePropType,
} from 'react-native';
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { FavoritesScreenProps } from '../../types/navigation-types.types';
import { StoreDispatch, StoreState } from '../../store/redux-store';
import { fetchFavoritesThunk } from '../../store/data';
import Block from '../../components/ui/block';
import { theme } from '../../theme';
import FavoriteCard from '../../components/favorites/favorites-card';

const Favorites: React.FunctionComponent<FavoritesScreenProps> = ({
  navigation,
  route,
}) => {
  const dispatch = useDispatch<StoreDispatch>();
  const { favorites, loading } = useSelector((state: StoreState) => state.data);

  useEffect(() => {
    dispatch(fetchFavoritesThunk());
  }, [dispatch]);

  if (loading) {
    return (
      <Block
        contentContainerStyle={styles.loadingContainer}
        backgroundColor={theme.background}
      >
        <ActivityIndicator size="large" color={theme.primary} />
      </Block>
    );
  }

  return (
    <Block
      contentContainerStyle={styles.container}
      backgroundColor={theme.background}
      withoutScroll={true}
    >
      {favorites.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No favorites yet</Text>
          <Text style={styles.emptySubtext}>
            Start adding destinations to your favorites!
          </Text>
        </View>
      ) : (
        <FlatList
          data={favorites}
          keyExtractor={(item, index) => `${item.cityName}-${index}`}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => (
            <FavoriteCard
              imageUri={item.image as ImageSourcePropType}
              title={`${item.cityName}, ${item.country}`}
              subtitle={item.desc}
              initialLiked={true}
            />
          )}
        />
      )}
    </Block>
  );
};

export default Favorites;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 100,
  },
  emptyText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: theme.text,
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: theme.textLight,
  },
  listContent: {
    paddingBottom: 20,
    gap: 16,
    paddingHorizontal: 16,
  },
});
