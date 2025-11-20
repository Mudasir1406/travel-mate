import React, { memo, useCallback, useMemo, useRef } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  Pressable,
  Animated,
  Platform,
  GestureResponderEvent,
  ImageSourcePropType,
} from 'react-native';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import { theme } from '../../theme';

type IProps = {
  avatar: ImageSourcePropType | string;
  name?: string;
  handle?: string;
  size?: number;
  verified?: boolean;
  onPressAvatar?: (e: GestureResponderEvent) => void;
  testID?: string;
};

const DEFAULT_SIZE = 140;

function isRemote(source: ImageSourcePropType | string) {
  return typeof source === 'string';
}

const ProfileHeader: React.FC<IProps> = ({
  avatar,
  name,
  handle,
  size = DEFAULT_SIZE,
  verified = false,
  onPressAvatar,
  testID,
}) => {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const avatarContainerSize = useMemo(() => size + 12, [size]); // outer ring padding
  const imageSize = useMemo(() => size, [size]);
  const borderRadius = useMemo(
    () => avatarContainerSize / 2,
    [avatarContainerSize],
  );

  const pressIn = useCallback(() => {
    Animated.spring(scaleAnim, {
      toValue: 0.97,
      useNativeDriver: true,
      speed: 20,
      bounciness: 6,
    }).start();
  }, [scaleAnim]);

  const pressOut = useCallback(() => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
      speed: 20,
      bounciness: 6,
    }).start();
  }, [scaleAnim]);

  const avatarSource = isRemote(avatar)
    ? { uri: avatar as string }
    : (avatar as ImageSourcePropType);

  return (
    <View style={styles.wrapper} testID={testID}>
      <Pressable
        accessibilityRole="imagebutton"
        accessibilityLabel={`${name} avatar`}
        onPress={onPressAvatar}
        onPressIn={pressIn}
        onPressOut={pressOut}
        disabled={!onPressAvatar}
        hitSlop={8}
        android_ripple={{ color: theme.black, radius: avatarContainerSize / 2 }}
      >
        <Animated.View
          style={[
            styles.avatarOuter,
            {
              width: avatarContainerSize,
              height: avatarContainerSize,
              borderRadius,
              transform: [{ scale: scaleAnim }],
            },
          ]}
        >
          <View
            style={[
              styles.avatarRing,
              {
                width: avatarContainerSize,
                height: avatarContainerSize,
                borderRadius,
              },
            ]}
          >
            <Image
              source={avatarSource}
              style={[
                styles.avatarImage,
                {
                  width: imageSize,
                  height: imageSize,
                  borderRadius: imageSize / 2,
                },
              ]}
            />
            {verified ? (
              <View
                style={[
                  styles.badgeContainer,
                  { right: Math.max(8, avatarContainerSize * -0.07) },
                ]}
              >
                <View style={styles.badge}>
                  <FontAwesome5
                    name="check"
                    size={12}
                    color={theme.white}
                    solid
                  />
                </View>
              </View>
            ) : null}
          </View>
        </Animated.View>
      </Pressable>

      <View style={styles.textGroup}>
        <Text
          style={[styles.nameText]}
          numberOfLines={1}
          accessibilityRole="header"
          accessibilityLabel={`Display name ${name}`}
        >
          {name}
        </Text>
        {handle ? (
          <Text
            style={styles.handleText}
            numberOfLines={1}
            accessibilityLabel={`Handle ${handle}`}
          >
            {handle.startsWith('@') ? handle : `@${handle}`}
          </Text>
        ) : null}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
    paddingTop: 16,
    backgroundColor: 'transparent',
  },
  avatarOuter: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarRing: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.white,
    padding: 6,
    ...Platform.select({
      ios: {
        shadowColor: theme.shadow,
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.12,
        shadowRadius: 10,
      },
      android: {
        elevation: 3,
      },
    }),
  },
  avatarImage: {
    backgroundColor: theme.background,
  },
  badgeContainer: {
    position: 'absolute',
    bottom: -6,
  },
  badge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: theme.primary,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#fff',
    ...Platform.select({
      ios: {
        shadowColor: theme.shadow,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.12,
        shadowRadius: 6,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  textGroup: {
    marginTop: 16,
    alignItems: 'center',
  },
  nameText: {
    fontSize: 22,
    fontWeight: '700',
    color: theme.text,
  },
  handleText: {
    marginTop: 6,
    fontSize: 16,
    color: theme.icon,
    fontWeight: '500',
  },
});

export default memo(ProfileHeader);
