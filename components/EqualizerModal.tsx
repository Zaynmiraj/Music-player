import React, { useState } from 'react';
import { View, Text, StyleSheet, Modal, Pressable, ScrollView } from 'react-native';
import { BlurView } from 'expo-blur';
import { X, RotateCcw, Power } from 'lucide-react-native';
import { useTheme } from '@/contexts/ThemeContext';
import { useEqualizer } from '@/contexts/EqualizerContext';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  runOnJS,
  useAnimatedGestureHandler
} from 'react-native-reanimated';
import { PanGestureHandler } from 'react-native-gesture-handler';

interface EqualizerModalProps {
  visible: boolean;
  onClose: () => void;
}

export function EqualizerModal({ visible, onClose }: EqualizerModalProps) {
  const { colors, isDark } = useTheme();
  const { 
    isEnabled, 
    currentPreset, 
    bands, 
    presets, 
    toggleEqualizer,
    setBandGain,
    applyPreset,
    resetEqualizer
  } = useEqualizer();

  const sliderHeight = 200;
  const sliderRange = 12; // -12dB to +12dB

  const createSliderGesture = (index: number) => {
    const translateY = useSharedValue((sliderRange - bands[index].gain) * (sliderHeight / (sliderRange * 2)));

    return useAnimatedGestureHandler({
      onStart: (_, context) => {
        context.startY = translateY.value;
      },
      onActive: (event, context) => {
        const newY = Math.max(0, Math.min(sliderHeight, context.startY + event.translationY));
        translateY.value = newY;
        
        const newValue = sliderRange - (newY / sliderHeight) * (sliderRange * 2);
        const roundedValue = Math.round(newValue);
        
        runOnJS(setBandGain)(index, roundedValue);
      },
    });
  };

  const renderSlider = (band: any, index: number) => {
    const value = band.gain;
    const sliderPosition = (sliderRange - value) * (sliderHeight / (sliderRange * 2));

    const animatedStyle = useAnimatedStyle(() => {
      return {
        transform: [{ translateY: sliderPosition }],
      };
    });

    return (
      <View key={band.frequency} style={styles.sliderContainer}>
        <Text style={[styles.frequencyLabel, { color: colors.textSecondary }]}>
          {band.frequency}
        </Text>
        
        <View style={[styles.slider, { backgroundColor: colors.border }]}>
          <View style={[styles.sliderCenter, { backgroundColor: colors.textSecondary }]} />
          
          <PanGestureHandler onGestureEvent={createSliderGesture(index)}>
            <Animated.View 
              style={[
                styles.sliderThumb, 
                { backgroundColor: isEnabled ? colors.primary : colors.textSecondary },
                animatedStyle
              ]} 
            />
          </PanGestureHandler>
        </View>
        
        <Text style={[styles.valueLabel, { color: colors.textSecondary }]}>
          {value > 0 ? `+${value}` : value}dB
        </Text>
      </View>
    );
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <BlurView intensity={isDark ? 20 : 80} style={styles.modalContent}>
          <View style={styles.header}>
            <View style={styles.headerLeft}>
              <View style={[styles.headerIcon, { backgroundColor: colors.primary + '20' }]}>
                <Power size={20} color={isEnabled ? colors.primary : colors.textSecondary} />
              </View>
              <View>
                <Text style={[styles.title, { color: colors.text }]}>Equalizer</Text>
                <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
                  {isEnabled ? 'Enabled' : 'Disabled'} • {currentPreset}
                </Text>
              </View>
            </View>
            <View style={styles.headerActions}>
              <Pressable style={styles.headerAction} onPress={toggleEqualizer}>
                <Power size={20} color={isEnabled ? colors.primary : colors.textSecondary} />
              </Pressable>
              <Pressable style={styles.headerAction} onPress={resetEqualizer}>
                <RotateCcw size={20} color={colors.textSecondary} />
              </Pressable>
              <Pressable style={styles.headerAction} onPress={onClose}>
                <X size={20} color={colors.textSecondary} />
              </Pressable>
            </View>
          </View>

          <ScrollView 
            horizontal 
            style={styles.presetsContainer}
            showsHorizontalScrollIndicator={false}
          >
            {presets.map((preset) => (
              <Pressable
                key={preset.name}
                style={[
                  styles.presetChip,
                  {
                    backgroundColor: currentPreset === preset.name ? colors.primary : colors.surface,
                    opacity: isEnabled ? 1 : 0.5,
                  }
                ]}
                onPress={() => applyPreset(preset.name)}
                disabled={!isEnabled}
              >
                <Text
                  style={[
                    styles.presetText,
                    {
                      color: currentPreset === preset.name ? colors.background : colors.text,
                    }
                  ]}
                >
                  {preset.name}
                </Text>
              </Pressable>
            ))}
          </ScrollView>

          <View style={[styles.equalizerContainer, { opacity: isEnabled ? 1 : 0.5 }]}>
            <ScrollView 
              horizontal 
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.slidersContent}
            >
              {bands.map((band, index) => renderSlider(band, index))}
            </ScrollView>
          </View>
        </BlurView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    height: '75%',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    overflow: 'hidden',
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  headerIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  title: {
    fontSize: 20,
    fontFamily: 'Inter-Bold',
  },
  subtitle: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
  },
  headerActions: {
    flexDirection: 'row',
    gap: 8,
  },
  headerAction: {
    padding: 8,
  },
  presetsContainer: {
    marginBottom: 32,
  },
  presetChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
  },
  presetText: {
    fontSize: 14,
    fontFamily: 'Inter-Medium',
  },
  equalizerContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  slidersContent: {
    alignItems: 'center',
    paddingHorizontal: 20,
    gap: 20,
  },
  sliderContainer: {
    alignItems: 'center',
    height: 280,
  },
  frequencyLabel: {
    fontSize: 12,
    fontFamily: 'Inter-Medium',
    marginBottom: 12,
    transform: [{ rotate: '-45deg' }],
    width: 40,
    textAlign: 'center',
  },
  slider: {
    width: 4,
    height: 200,
    borderRadius: 2,
    position: 'relative',
    justifyContent: 'center',
  },
  sliderCenter: {
    position: 'absolute',
    left: -2,
    right: -2,
    height: 1,
    top: '50%',
  },
  sliderThumb: {
    width: 20,
    height: 20,
    borderRadius: 10,
    position: 'absolute',
    left: -8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  valueLabel: {
    fontSize: 10,
    fontFamily: 'Inter-Regular',
    marginTop: 12,
    minWidth: 30,
    textAlign: 'center',
  },
});