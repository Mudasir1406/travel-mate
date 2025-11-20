import { Platform, StyleSheet, Text, View } from 'react-native';
import React, { useCallback, useMemo } from 'react';
import { fontStyles } from '../../constants/fonts';
import { SPACING, theme } from '../../theme';
import AppButton from '../ui/app-button';
import SettingsItem from './settings-item';
import { useDispatch } from 'react-redux';
import { StoreDispatch } from '../../store/redux-store';
import { authActions } from '../../store/auth';
type SectionData = {
  title?: string;
  data: {
    id: string;
    title: string;
    icon: { name: string; lib?: 'Feather' | 'MaterialCommunityIcons' };
    subtitle?: string;
    onPress?: () => void;
  }[];
};
const onPressPlaceholder = (id: string) => {
  console.log('Pressed', id);
};
const SettingsOptions = () => {
  const dispatch = useDispatch<StoreDispatch>();
  const sections: SectionData[] = useMemo(
    () => [
      {
        title: 'ACCOUNT',
        data: [
          {
            id: 'edit_profile',
            title: 'Edit Profile',
            icon: { name: 'account', lib: 'MaterialCommunityIcons' },
            onPress: () => onPressPlaceholder('edit_profile'),
          },
          {
            id: 'change_password',
            title: 'Change Password',
            icon: { name: 'lock', lib: 'MaterialCommunityIcons' },
            onPress: () => onPressPlaceholder('change_password'),
          },
          {
            id: 'linked_accounts',
            title: 'Linked Accounts',
            icon: { name: 'link', lib: 'MaterialCommunityIcons' },
            onPress: () => onPressPlaceholder('linked_accounts'),
          },
        ],
      },
      {
        title: 'APP SETTINGS',
        data: [
          {
            id: 'notifications',
            title: 'Notifications',
            icon: { name: 'bell-outline', lib: 'MaterialCommunityIcons' },
            onPress: () => onPressPlaceholder('notifications'),
          },
          {
            id: 'privacy_security',
            title: 'Privacy & Security',
            icon: { name: 'shield-outline', lib: 'MaterialCommunityIcons' },
            onPress: () => onPressPlaceholder('privacy_security'),
          },
          {
            id: 'appearance',
            title: 'Appearance',
            subtitle: 'System',
            icon: { name: 'theme-light-dark', lib: 'MaterialCommunityIcons' },
            onPress: () => onPressPlaceholder('appearance'),
          },
        ],
      },
      {
        title: 'SUPPORT & LEGAL',
        data: [
          {
            id: 'help_support',
            title: 'Help & Support',
            icon: {
              name: 'help-circle-outline',
              lib: 'MaterialCommunityIcons',
            },
            onPress: () => onPressPlaceholder('help_support'),
          },
          {
            id: 'terms_service',
            title: 'Terms of Service',
            icon: {
              name: 'file-document-outline',
              lib: 'MaterialCommunityIcons',
            },
            onPress: () => onPressPlaceholder('terms_service'),
          },
          {
            id: 'privacy_policy',
            title: 'Privacy Policy',
            icon: {
              name: 'shield-account-outline',
              lib: 'MaterialCommunityIcons',
            },
            onPress: () => onPressPlaceholder('privacy_policy'),
          },
        ],
      },
    ],
    [onPressPlaceholder],
  );

  const handleLogout = useCallback(() => {
    dispatch(authActions.logout());
  }, []);
  return (
    <View style={styles.manualContainer}>
      {sections.map((section, sIndex) => (
        <View key={sIndex} style={styles.sectionCardWrapper}>
          <Text style={styles.sectionHeader}>{section.title}</Text>
          <View style={styles.card}>
            {section.data.map((item, index) => {
              const isLast = index === section.data.length - 1;
              return (
                <View key={item.id}>
                  <SettingsItem
                    testID={item.id}
                    iconName={item.icon.name}
                    iconLibrary={item.icon.lib as any}
                    title={item.title}
                    subtitle={item.subtitle}
                    onPress={item.onPress}
                    showChevron
                  />
                  {!isLast && <View style={styles.divider} />}
                </View>
              );
            })}
          </View>
        </View>
      ))}
      <AppButton
        title="Logout"
        variant="secondary"
        onPress={handleLogout}
      ></AppButton>
      <Text style={styles.versionText}>Travel Mate v1.0.0</Text>
    </View>
  );
};

export default SettingsOptions;

const styles = StyleSheet.create({
  content: {
    padding: SPACING.page,
  },
  manualContainer: {
    // padding: SPACING.page,
    paddingTop: Platform.OS === 'android' ? 12 : 0,
  },
  sectionCardWrapper: {
    marginBottom: 18,
  },
  sectionHeader: {
    color: theme.text,
    fontWeight: '700',
    marginBottom: 10,
    fontSize: 13,
    letterSpacing: 0.6,
  },
  card: {
    backgroundColor: theme.cardBg,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: theme.border,
    overflow: 'hidden',
    ...Platform.select({
      ios: {
        shadowColor: theme.shadow,
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 1,
        shadowRadius: 12,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  divider: {
    height: 1,
    backgroundColor: theme.divider,
    marginLeft: SPACING.itemHorizontal + 44 + 12,
  },
  versionText: {
    textAlign: 'center',
    color: theme.icon,
    marginTop: 20,
    ...fontStyles.regular,
  },
});
