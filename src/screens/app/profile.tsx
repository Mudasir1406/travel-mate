import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { ProfileScreenProps } from '../../types/navigation-types.types';
import Block from '../../components/ui/block';
import ProfileHeader from '../../components/profile/profile-header';
import { useSelector } from 'react-redux';
import { StoreState } from '../../store/redux-store';
import AppButton from '../../components/ui/app-button';
import { SPACING } from '../../theme';
import Analytics from '../../components/profile/analytics';
import PersonalInfo from '../../components/profile/personal-info';
import RecentTrips from '../../components/profile/recent-trips';

const Profile: React.FunctionComponent<ProfileScreenProps> = ({
  navigation,
  route,
}) => {
  const { user } = useSelector((state: StoreState) => state.auth);
  return (
    <Block contentContainerStyle={styles.container}>
      <ProfileHeader
        avatar={user?.avatar || ''}
        name={user?.name}
        verified={true}
        handle={user?.name.split(' ').join('_') || ''}
      />
      <AppButton
        title="Edit Profile"
        variant="primary"
        onPress={() => {}}
        style={styles.editButton}
      />
      <Analytics />
      <PersonalInfo />
      <RecentTrips />
    </Block>
  );
};

export default Profile;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: SPACING.itemHorizontal,
  },
  editButton: {
    marginHorizontal: SPACING.itemHorizontal * 2,
  },
});
