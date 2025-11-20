import {
  Image,
  ImageSourcePropType,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import React from 'react';
import { theme } from '../../theme';

interface IProps {
  source: ImageSourcePropType;
  destinationName: string;
  countryName: string;
}

const DestinationCard: React.FunctionComponent<IProps> = ({
  source,
  destinationName,
  countryName,
}) => {
  return (
    <View style={styles.container}>
      <Image source={source} style={styles.imageStyle} />
      <Text style={styles.destinationName}>{destinationName}</Text>
      <Text style={styles.countryName}>{countryName}</Text>
    </View>
  );
};

export default DestinationCard;

const styles = StyleSheet.create({
  container: {
    marginRight: 16,
  },
  imageStyle: {
    width: 200,
    height: 200,
    borderRadius: 12,
    overflow: 'hidden',
  },
  destinationName: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 10,
    color: theme.black,
  },
  countryName: {
    fontSize: 16,
    marginTop: 4,
    color: theme.textLight,
  },
});
