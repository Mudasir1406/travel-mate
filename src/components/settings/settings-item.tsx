import React, { memo, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Platform,
  ViewStyle,
  TextStyle,
  AccessibilityRole,
} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { SPACING, theme, TYPO } from '../../theme/index';
import { fontStyles } from '../../constants/fonts';

type IconLibrary = 'Feather' | 'MaterialCommunityIcons';

type Props = {
  id?: string;
  iconName: string;
  iconLibrary?: IconLibrary;
  title: string;
  subtitle?: string;
  onPress?: () => void;
  disabled?: boolean;
  showChevron?: boolean;
  style?: ViewStyle;
  titleStyle?: TextStyle;
  accessibilityRole?: AccessibilityRole;
  testID?: string;
};

const IconRenderer = ({
  lib = 'Feather',
  name,
  size = 20,
  color = theme.accent,
}: any) => {
  if (lib === 'MaterialCommunityIcons') {
    return <MaterialCommunityIcons name={name} size={size} color={color} />;
  }
  return <Feather name={name} size={size} color={color} />;
};

function SettingsItemComponent({
  iconName,
  iconLibrary = 'Feather',
  title,
  subtitle,
  onPress,
  disabled = false,
  showChevron = true,
  style,
  titleStyle,
  accessibilityRole,
  testID,
}: Props) {
  const handlePress = useCallback(() => {
    if (disabled) return;
    onPress?.();
  }, [disabled, onPress]);

  return (
    <Pressable
      style={({ pressed }) => [
        styles.container,
        style,
        pressed && !disabled ? styles.pressed : null,
      ]}
      onPress={handlePress}
      accessibilityRole={accessibilityRole ?? 'button'}
      accessibilityState={{ disabled }}
      accessibilityLabel={`${title}${subtitle ? `, ${subtitle}` : ''}`}
      testID={testID}
      android_ripple={{ color: '#00000006' }}
    >
      <View style={styles.left}>
        <View style={styles.iconBox}>
          <IconRenderer
            lib={iconLibrary}
            name={iconName}
            size={18}
            color={theme.accent}
          />
        </View>
        <Text style={[styles.title, titleStyle]} numberOfLines={1}>
          {title}
        </Text>
      </View>

      <View style={styles.right}>
        {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
        {showChevron ? (
          <Feather
            name="chevron-right"
            size={20}
            color={theme.chevron}
            style={styles.chev}
          />
        ) : null}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING.itemVertical,
    paddingHorizontal: SPACING.itemHorizontal,
    backgroundColor: theme.white,
    justifyContent: 'space-between',
  },
  pressed: {
    backgroundColor: '#F3F8FB',
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    paddingRight: 8,
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 10,
    backgroundColor: theme.iconBackground,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    // subtle shadow to lift the icon card
    ...Platform.select({
      ios: {
        shadowColor: theme.shadow,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 1,
        shadowRadius: 8,
      },
      android: {
        elevation: 0.5,
      },
    }),
  },
  title: {
    fontSize: TYPO.titleSize,
    color: theme.text,
    ...fontStyles.regular,
  },
  right: {
    flexDirection: 'row',
    alignItems: 'center',
    minWidth: 30,
    justifyContent: 'flex-end',
  },
  subtitle: {
    color: theme.icon,
    fontSize: TYPO.subtitleSize,
    marginRight: 8,
    textAlign: 'right',
  },
  chev: {
    opacity: 0.9,
  },
});

export default memo(SettingsItemComponent);
