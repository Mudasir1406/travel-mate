import React, { useCallback, useMemo } from 'react';
import {
  View,
  Text,
  SectionList,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  Platform,
  ViewToken,
} from 'react-native';
import SettingsItem from '../../components/settings/settings-item';
import { SPACING, theme } from '../../theme';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { SettingsScreenProps } from '../../types/navigation-types.types';
import Block from '../../components/ui/block';
import AppButton from '../../components/ui/app-button';
import { useDispatch } from 'react-redux';
import { Store } from '@reduxjs/toolkit';
import { StoreDispatch } from '../../store/redux-store';
import { authActions } from '../../store/auth';
import { fontStyles } from '../../constants/fonts';
import SettingsOptions from '../../components/settings/settings-options';

const Setting: React.FunctionComponent<SettingsScreenProps> = () => {
  return (
    <Block viewStyle={styles.safe} contentContainerStyle={styles.safe}>
      <SettingsOptions />
    </Block>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: theme.background,
    padding: SPACING.page,
  },
});

export default Setting;
