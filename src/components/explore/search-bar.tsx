import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { TextInput } from 'react-native-gesture-handler';
import { theme } from '../../theme';
import { fontStyles } from '../../constants/fonts';
type IProps = {};

const SearchBar: React.FunctionComponent<IProps> = () => {
  return (
    <View style={styles.searchBarContainer}>
      <Ionicons name="search" size={24} color={theme.icon} />
      <TextInput
        placeholder="Search destinations, deals..."
        style={styles.input}
      />
      <Ionicons name="options-outline" size={24} color={theme.icon} />
    </View>
  );
};

export default SearchBar;

const styles = StyleSheet.create({
  searchBarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    paddingVertical: 5,
    backgroundColor: theme.white,
    borderRadius: 8,
    shadowColor: theme.black,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,

    elevation: 1,
    marginTop: 10,
  },
  input: {
    flex: 1,
    marginHorizontal: 10,
    fontSize: 16,
    color: theme.black,
    ...fontStyles.regular,
  },
});
