import React from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  View,
  ViewStyle,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface ScreenWrapperProps {
  children: React.ReactNode;
  style?: ViewStyle;
  top?: boolean;
  bottom?: boolean;
  left?: boolean;
  right?: boolean;
  keyboard?: boolean;
}

const ScreenWrapper: React.FC<ScreenWrapperProps> = ({
  children,
  style,
  top = true,
  bottom = true,
  left = true,
  right = true,
  keyboard = false,
}) => {
  const insets = useSafeAreaInsets();
  const Container = keyboard ? KeyboardAvoidingView : View;

  return (
    <Container
      style={[
        styles.container,
        {
          paddingTop: top ? insets.top : 0,
          paddingBottom: bottom ? insets.bottom : 0,
          paddingLeft: left ? insets.left : 0,
          paddingRight: right ? insets.right : 0,
        },
        style,
      ]}
      behavior={keyboard && Platform.OS === 'ios' ? 'padding' : undefined}
    >
      {children}
    </Container>
  );
};

export default ScreenWrapper;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
});
