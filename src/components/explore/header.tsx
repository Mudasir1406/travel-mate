import { Image, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import Feather from 'react-native-vector-icons/Feather';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { useSelector } from 'react-redux';
import { StoreState } from '../../store/redux-store';
import { fontStyles } from '../../constants/fonts';
import { theme } from '../../theme';
type IProps = {
  onMenuPress: () => void;
  routeName?: string;
};

const ExploreHeader: React.FunctionComponent<IProps> = ({
  onMenuPress,
  routeName,
}) => {
  const { user } = useSelector((state: StoreState) => state.auth);
  return (
    <View style={styles.headerContainer}>
      <View style={styles.userInfo}>
        <Feather
          name="align-left"
          size={30}
          color={theme.black}
          onPress={onMenuPress}
        />
        {!routeName && (
          <React.Fragment>
            <Image source={{ uri: user?.avatar }} style={styles.avatar} />
            <Text style={styles.helloText}>
              Hello, {user?.name.split(' ')[0]}!
            </Text>
          </React.Fragment>
        )}
      </View>
      {routeName && <Text style={styles.helloText}>{routeName}</Text>}

      <MaterialIcons name="notifications-none" size={30} color={theme.black} />
    </View>
  );
};

export default ExploreHeader;

const styles = StyleSheet.create({
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: theme.background,
    height: 80,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  avatar: { width: 50, height: 50, borderRadius: 25 },
  helloText: {
    fontSize: 18,
    color: theme.black,
    ...fontStyles.bold,
  },
});
