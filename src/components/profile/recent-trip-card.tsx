import {
  Image,
  ImageSourcePropType,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import React from 'react';
import Feather from 'react-native-vector-icons/Feather';
import { fontStyles } from '../../constants/fonts';
import { theme } from '../../theme';

type IProps = {
  country: string;
  city: string;
  date: string;
  image: ImageSourcePropType;
};

const RecentTripCard: React.FC<IProps> = ({ country, city, date, image }) => {
  return (
    <View style={styles.container}>
      <View style={styles.personalInfoRow}>
        <Image source={image} style={styles.image} />
        <View style={styles.infoTextContainer}>
          <Text style={styles.value}>
            {city}, {country}
          </Text>
          <Text style={styles.date}>{date}</Text>
        </View>
        <Feather
          name="chevron-right"
          size={24}
          color={theme.chevron}
          style={styles.chev}
        />
      </View>
    </View>
  );
};

export default RecentTripCard;

const styles = StyleSheet.create({
  container: {},
  personalInfoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },
  value: {
    ...fontStyles.bold,
    color: theme.black,
    fontSize: 16,
  },
  date: {
    ...fontStyles.regular,
    color: theme.icon,
    fontSize: 16,
  },
  divider: {
    height: 1,
    width: '100%',
    backgroundColor: theme.divider,
  },
  image: { width: 50, height: 50, borderRadius: 8 },
  infoTextContainer: { marginLeft: 16, flex: 1 },
  chev: {
    opacity: 0.9,
  },
});
