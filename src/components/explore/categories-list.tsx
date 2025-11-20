import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import Chip from '../ui/chip';

const categories = [
  'All',
  'Popular',
  'Recommended',
  'New',
  'Trending',
  'Nearby',
];
const CategoriesList = () => {
  const [activeCategory, setActiveCategory] = React.useState('All');
  const onPressCateggory = (cat: string) => {
    setActiveCategory(cat);
  };
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      {categories.map(cat => (
        <Chip
          key={cat}
          value={cat}
          isActive={cat === activeCategory}
          onPress={() => onPressCateggory(cat)}
        />
      ))}
    </ScrollView>
  );
};

export default CategoriesList;

const styles = StyleSheet.create({
  container: {
    paddingVertical: 16,
  },
});
