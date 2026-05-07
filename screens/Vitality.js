import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Animated, Easing } from 'react-native';
import { Droplet, Zap, Target, ArrowUpRight } from 'lucide-react-native';
import { Colors } from '../theme/colors';

const Vitality = () => {
  const waveAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(waveAnim, {
          toValue: 1,
          duration: 6000,
          easing: Easing.bezier(0.44, 0.05, 0.55, 0.95),
          useNativeDriver: true,
        }),
        Animated.timing(waveAnim, {
          toValue: 0,
          duration: 6000,
          easing: Easing.bezier(0.44, 0.05, 0.55, 0.95),
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, [waveAnim]);

  const waveShift = waveAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [-20, 20],
  });

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Vitality</Text>
      </View>

      <View style={styles.hydrationCard}>
        <View style={styles.cardHeader}>
          <View style={styles.iconBox}>
             <Droplet size={20} color={Colors.primary} />
          </View>
          <Text style={styles.cardTag}>LIQUID STATE</Text>
          <Text style={styles.cardTitle}>1.2L</Text>
          <Text style={styles.cardGoal}>Goal: 2.5L</Text>
        </View>
        
        <View style={styles.liquidVisual}>
           {/* Liquid Glass Refraction Layers */}
           <Animated.View style={[styles.liquidBase, { transform: [{ translateY: waveShift }] }]} />
           <Animated.View style={[styles.wave, { bottom: '30%', opacity: 0.1, transform: [{ translateX: waveShift }, { scaleY: 1.2 }] }]} />
           <Animated.View style={[styles.wave, { bottom: '25%', opacity: 0.05, transform: [{ translateX: Animated.multiply(waveShift, -1) }] }]} />
        </View>

        <TouchableOpacity style={styles.addButton} activeOpacity={0.8}>
          <Text style={styles.addButtonText}>Refill</Text>
          <ArrowUpRight size={16} color={Colors.primary} />
        </TouchableOpacity>
      </View>

      <View style={styles.nutritionGrid}>
         <View style={styles.nutritionCard}>
            <Zap size={24} color={Colors.primary} />
            <Text style={styles.nutValue}>1,420</Text>
            <Text style={styles.nutLabel}>KCAL REMAINING</Text>
         </View>
         <View style={[styles.nutritionCard, { backgroundColor: Colors.secondaryContainer }]}>
            <Target size={24} color={Colors.onSecondaryContainer} />
            <Text style={[styles.nutValue, { color: Colors.onSecondaryContainer }]}>85%</Text>
            <Text style={[styles.nutLabel, { color: Colors.onSecondaryContainer }]}>DAILY TARGET</Text>
         </View>
      </View>

      <View style={styles.activityCard}>
         <Text style={styles.sectionTitle}>Energy Flow</Text>
         <View style={styles.barChart}>
            {[40, 70, 45, 90, 65, 80, 50].map((h, i) => (
              <View key={i} style={[styles.bar, { height: h, opacity: i === 3 ? 1 : 0.2 }]} />
            ))}
         </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.surface,
  },
  content: {
    padding: 24,
    paddingTop: 80,
    paddingBottom: 160,
  },
  header: {
    marginBottom: 40,
  },
  headerTitle: {
    fontSize: 32,
    fontFamily: 'Manrope-Bold',
    color: Colors.primary,
  },
  hydrationCard: {
    backgroundColor: Colors.surfaceContainerLowest,
    borderRadius: 48,
    padding: 32,
    height: 400,
    overflow: 'hidden',
    marginBottom: 32,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.8)',
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 30 },
    shadowOpacity: 0.05,
    shadowRadius: 40,
    elevation: 5,
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
  },
  cardTag: {
    fontSize: 10,
    fontWeight: '900',
    color: Colors.outline,
    letterSpacing: 2,
    opacity: 0.5,
  },
  cardTitle: {
    fontSize: 64,
    fontFamily: 'Manrope-ExtraBold',
    color: Colors.primary,
    letterSpacing: -2,
  },
  cardGoal: {
    fontSize: 14,
    color: Colors.onSurfaceVariant,
    fontFamily: 'Manrope-Medium',
    opacity: 0.6,
  },
  liquidVisual: {
    position: 'absolute',
    bottom: 0, left: 0, right: 0,
    height: '100%',
    zIndex: -1,
  },
  liquidBase: {
    position: 'absolute',
    bottom: -20, left: 0, right: 0,
    height: '45%',
    backgroundColor: Colors.primary,
    opacity: 0.08,
  },
  wave: {
    position: 'absolute',
    left: -100, right: -100,
    height: 300,
    backgroundColor: Colors.primary,
    borderRadius: 120,
  },
  addButton: {
    position: 'absolute',
    bottom: 32,
    right: 32,
    backgroundColor: 'white',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 100,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.08,
    shadowRadius: 20,
  },
  addButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.primary,
  },
  nutritionGrid: {
    flexDirection: 'row',
    gap: 20,
    marginBottom: 32,
  },
  nutritionCard: {
    flex: 1,
    backgroundColor: Colors.surfaceContainerLow,
    borderRadius: 36,
    padding: 24,
    alignItems: 'center',
  },
  nutValue: {
    fontSize: 28,
    fontFamily: 'Manrope-Bold',
    color: Colors.primary,
    marginTop: 16,
  },
  nutLabel: {
    fontSize: 10,
    fontWeight: '800',
    color: Colors.outline,
    letterSpacing: 1,
    marginTop: 4,
    opacity: 0.6,
  },
  activityCard: {
    backgroundColor: Colors.surfaceContainerLow,
    borderRadius: 40,
    padding: 32,
  },
  sectionTitle: {
    fontSize: 20,
    fontFamily: 'Manrope-Bold',
    color: Colors.primary,
    marginBottom: 24,
  },
  barChart: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    height: 120,
  },
  bar: {
    width: '10%',
    backgroundColor: Colors.primary,
    borderRadius: 12,
  },
});

export default Vitality;
