import React from 'react';
import LinearGradient from 'react-native-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors } from '../../utils/color';

export default function LinearGradientCombination({ children }) {
  const safeAreaInsets = useSafeAreaInsets();
  return (
    <LinearGradient
      colors={[colors.primary, colors.lightBG, colors.lightBG, colors.lightBG]}
      style={{
        flex: 1,
        width: '100%',
        height: '100%',
        paddingTop: safeAreaInsets.top,
        paddingBottom: safeAreaInsets.bottom,
      }}
      start={{ x: 0, y: 0 }} // Start point of the gradient (top-left)
      end={{ x: 1, y: 1 }} // End point of the gradient (bottom-right)
    >
      {children}
    </LinearGradient>
  );
}
