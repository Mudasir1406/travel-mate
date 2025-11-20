import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { fontStyles } from '../../constants/fonts';
import { theme } from '../../theme';
import { useSelector } from 'react-redux';
import { StoreState } from '../../store/redux-store';
import Icon from 'react-native-vector-icons/MaterialIcons';
import Fontisto from 'react-native-vector-icons/Fontisto';
import PersonalInfoCard from './personal-info-card';
const PersonalInfo = () => {
  const { user } = useSelector((state: StoreState) => state.auth);
  const personalInfoData = [
    {
      label: 'Email',
      value: user?.email || '',
      icon: <Fontisto name="email" size={24} color={theme.primary} />,
    },

    {
      label: 'Member',
      value: 'Member Since 2022',
      icon: <Icon name="calendar-today" size={24} color={theme.primary} />,
    },

    {
      label: 'Country',
      value: 'Pakistan',
      icon: <Icon name="public" size={24} color={theme.primary} />,
    },
  ];
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Personal Information</Text>
      {personalInfoData.map((info, index) => (
        <PersonalInfoCard
          key={info.label}
          icon={info.icon}
          value={info.value}
          isLast={index === personalInfoData.length - 1}
        />
      ))}
    </View>
  );
};

export default PersonalInfo;

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.white,
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: theme.border,
  },
  title: {
    fontSize: 18,
    marginBottom: 12,
    ...fontStyles.bold,
    color: theme.black,
  },
  personalInfoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },
  value: {
    ...fontStyles.regular,
    color: theme.text,
    marginLeft: 20,
    fontSize: 16,
  },
  divider: {
    height: 1,
    width: '100%',
    backgroundColor: theme.divider,
  },
});
