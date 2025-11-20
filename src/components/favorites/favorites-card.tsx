import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  Platform,
  ImageSourcePropType,
} from 'react-native';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import { theme } from '../../theme';
import { fontStyles } from '../../constants/fonts';

type IProps = {
  imageUri: ImageSourcePropType;
  title?: string;
  subtitle?: string;
  tag?: string;
  onTagPress?: () => void;
  initialLiked?: boolean;
};

const FavoriteCard: React.FunctionComponent<IProps> = ({
  imageUri,
  title = '',
  subtitle = '',
  tag = '',
  onTagPress,
  initialLiked = false,
}) => {
  const [liked, setLiked] = useState(initialLiked);

  return (
    <View style={styles.card}>
      <View style={styles.imageWrapper}>
        <Image source={imageUri} style={styles.image} resizeMode="cover" />
        <TouchableOpacity
          activeOpacity={0.8}
          style={styles.heartButton}
          onPress={() => setLiked(prev => !prev)}
        >
          <FontAwesome5
            name="heart"
            size={16}
            color={theme.white}
            solid={liked}
          />
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>{title}</Text>
        {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
        {tag ? (
          <TouchableOpacity onPress={onTagPress} activeOpacity={0.7}>
            <Text style={styles.tag}>{tag}</Text>
          </TouchableOpacity>
        ) : null}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 12,
    backgroundColor: theme.white,
    ...Platform.select({
      ios: {
        shadowColor: theme.black,
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.08,
        shadowRadius: 12,
      },
      android: {
        elevation: 3,
      },
    }),
    overflow: 'hidden',
  },
  imageWrapper: {
    height: 170,
    backgroundColor: '#eee',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  heartButton: {
    position: 'absolute',
    right: 12,
    top: 12,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: theme.orange, // coral-like color
    alignItems: 'center',
    justifyContent: 'center',
    ...Platform.select({
      ios: {
        shadowColor: theme.black,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 4,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  content: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: theme.white,
  },
  title: {
    fontSize: 18,
    color: theme.text,
    marginBottom: 4,
    ...fontStyles.bold,
  },
  subtitle: {
    fontSize: 14,
    color: theme.textLight,
    marginBottom: 10,
  },
  tag: {
    color: theme.primary,
    fontSize: 14,
    ...fontStyles.medium,
  },
});

export default FavoriteCard;
