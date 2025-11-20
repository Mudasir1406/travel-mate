import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { fontStyles } from '../../constants/fonts';
import { theme } from '../../theme';

type IProps = {
  icon: React.ReactNode;
  value: string;
  isLast?: boolean;
};

const PersonalInfoCard: React.FC<IProps> = ({ icon, value, isLast }) => {
  return (
    <View>
      <View style={styles.personalInfoRow}>
        {icon}
        <Text style={styles.value}>{value}</Text>
      </View>
      {!isLast && <View style={styles.divider} />}
    </View>
  );
};

export default PersonalInfoCard;

const styles = StyleSheet.create({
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
