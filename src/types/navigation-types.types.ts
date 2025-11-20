import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import {
  CompositeScreenProps,
  NavigatorScreenParams,
} from '@react-navigation/native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import {
  DrawerScreenProps,
  DrawerNavigationProp,
  DrawerNavigatorProps,
} from '@react-navigation/drawer';

export type RootBottomTabParams = {
  Explore: undefined;
  Favorites: undefined;
  Account: undefined;
};

export type DrawerStackParams = {
  Profile: undefined;
  Settings: undefined;
  DrawerTabs: DrawerNavigationProp<RootBottomTabParams>;
};

export type ProfileScreenProps = CompositeScreenProps<
  DrawerScreenProps<DrawerStackParams, 'Profile'>,
  NativeStackScreenProps<DrawerStackParams>
>;

export type SettingsScreenProps = CompositeScreenProps<
  DrawerScreenProps<DrawerStackParams, 'Settings'>,
  NativeStackScreenProps<DrawerStackParams>
>;
export type HomeScreenProps = CompositeScreenProps<
  DrawerScreenProps<DrawerStackParams, 'DrawerTabs'>,
  NativeStackScreenProps<DrawerStackParams>
>;

export type ExploreScreenProps = BottomTabScreenProps<
  RootBottomTabParams,
  'Explore'
>;

export type FavoritesScreenProps = BottomTabScreenProps<
  RootBottomTabParams,
  'Favorites'
>;

export type AccountScreenProps = BottomTabScreenProps<
  RootBottomTabParams,
  'Account'
>;
