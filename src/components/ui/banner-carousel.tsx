import {
  Dimensions,
  Pressable,
  View,
  Image,
  ViewStyle,
  StyleSheet,
  Text,
} from 'react-native';
import React, { useState } from 'react';
import Carousel from 'react-native-reanimated-carousel';
import { theme } from '../../theme';
import { fontStyles } from '../../constants/fonts';
import images from '../../constants/images';

export interface CarouselItem {
  image: any;
  cityName: string;
  country?: string;
  desc?: string;
}

interface IProps {
  carouselData: CarouselItem[];
  isLoading?: boolean;
  isLooped?: boolean;
  imageContainerStyle?: ViewStyle;
}

const { width: screenWidth } = Dimensions.get('window');

const BannerCarousel: React.FC<IProps> = ({
  carouselData,
  imageContainerStyle,
  isLooped = false,
}) => {
  const [slideIndex, setSlideIndex] = useState(0);

  return (
    <View style={styles.container}>
      <Carousel
        loop={isLooped}
        width={screenWidth - 24}
        height={(screenWidth - 24) / 1.5}
        autoPlay={true}
        data={carouselData}
        scrollAnimationDuration={1000}
        autoPlayInterval={3000}
        onSnapToItem={index => setSlideIndex(index)}
        renderItem={({ item, index }) => (
          <Pressable
            style={[styles.bannerContainer, imageContainerStyle]}
            key={index}
          >
            <Image
              style={styles.bannerImage}
              source={item.image}
              resizeMode="cover"
              defaultSource={images.newYorkCity}
            />
            <View style={styles.overlay}>
              <Text style={styles.cityName}>
                {item.cityName}, {item.country}
              </Text>
              {item.desc && <Text style={styles.desc}>{item.desc}</Text>}
            </View>
          </Pressable>
        )}
      />
      {carouselData.length > 1 && (
        <View style={styles.paginationContainer}>
          {carouselData.map((_, index) => (
            <View
              key={index}
              style={[
                styles.paginationDot,
                index === slideIndex && styles.activePaginationDot,
              ]}
            />
          ))}
        </View>
      )}
    </View>
  );
};

export default BannerCarousel;

const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginTop: 12,
    alignItems: 'center',
  },
  bannerContainer: {
    width: '100%',
    height: '100%',
    borderRadius: 12,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bannerImage: {
    width: '98%',
    height: '100%',
    borderRadius: 12,
  },
  paginationContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 12,
    gap: 6,
  },
  paginationDot: {
    width: 12,
    height: 8,
    borderRadius: 4,
    backgroundColor: theme.textLight,
    opacity: 0.3,
  },
  activePaginationDot: {
    width: 24,
    height: 8,
    borderRadius: 4,
    backgroundColor: theme.primary,
    opacity: 1,
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: '1%',
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.1)',
    borderRadius: 12,
    justifyContent: 'flex-end',
    alignItems: 'flex-start',
    width: '98%',
    padding: 16,
  },
  cityName: {
    fontSize: 24,
    color: '#fff',
    ...fontStyles.bold,
    textAlign: 'left',
    textShadowColor: theme.text,
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  desc: {
    fontSize: 14,
    color: theme.white,
    ...fontStyles.regular,
    textAlign: 'left',
    marginTop: 4,
    textShadowColor: theme.text,
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
});
