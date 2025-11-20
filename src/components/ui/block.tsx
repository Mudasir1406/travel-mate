import React, { JSX, ReactElement } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  View,
  Dimensions,
  StatusBar,
  ViewStyle,
  ViewProps,
  FlexStyle,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { theme } from '../../theme';
const { width, height } = Dimensions.get('window');
interface props {
  contentContainerStyle?: ViewStyle;
  justifyContent?: FlexStyle['justifyContent'];
  alignItems?: FlexStyle['alignItems'];
  children?: string | JSX.Element | JSX.Element[] | null;
  backgroundColor?: string;
  scrollStyle?: ViewStyle;
  withoutScroll?: boolean;
  navigation?: props;
  viewStyle?: ViewStyle;
}
const Block: React.FunctionComponent<props> = ({
  contentContainerStyle,
  justifyContent,
  alignItems,
  children,
  backgroundColor,
  scrollStyle,
  withoutScroll,
  navigation,
  viewStyle,
}) => {
  const externalStyle: ViewStyle = {
    justifyContent: justifyContent || 'flex-start',
    alignItems: alignItems || 'stretch',
    backgroundColor: backgroundColor || theme.background,
  };
  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={1}
      style={[
        {
          flex: 1,
        },
        externalStyle,
      ]}
    >
      <StatusBar
        hidden={false}
        barStyle="dark-content"
        backgroundColor={theme.background}
      />

      {withoutScroll ? (
        <View style={[viewStyle, { flex: 1 }]}>{children}</View>
      ) : (
        <ScrollView
          style={[scrollStyle, { flex: 1 }]}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[contentContainerStyle]}
          keyboardShouldPersistTaps="handled"
        >
          {children}
        </ScrollView>
      )}
    </KeyboardAvoidingView>
  );
};

export default Block;
