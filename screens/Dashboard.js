import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions, Animated, Easing } from 'react-native';
import { Colors } from '../theme/colors';
import MetricRing from '../components/MetricRing';
import { User, Bell } from 'lucide-react-native';

const { width } = Dimensions.get('window');

const Dashboard = () => {
  const breatheAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(breatheAnim, {
          toValue: 1,
          duration: 4500,
          easing: Easing.bezier(0.4, 0, 0.2, 1),
          useNativeDriver: true,
        }),
        Animated.timing(breatheAnim, {
          toValue: 0,
          duration: 4500,
          easing: Easing.bezier(0.4, 0, 0.2, 1),
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, [breatheAnim]);

  const liquidScale = breatheAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 1.5],
  });

  const liquidOpacity = breatheAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.1, 0.4],
  });

  const innerScale = breatheAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 1.2],
  });

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Good morning,</Text>
          <Text style={styles.name}>Sarah</Text>
        </View>
        <TouchableOpacity style={styles.iconBtn}>
           <Bell size={24} color={Colors.primary} />
        </TouchableOpacity>
      </View>

      <View style={styles.bentoGrid}>
        <View style={[styles.card, styles.breathingCard]}>
          <Text style={styles.cardLabel}>MINDFULNESS</Text>
          <Text style={styles.cardTitle}>Liquid Breath</Text>
          <View style={styles.breathingContainer}>
             {/* Liquid Glass Layers */}
             <Animated.View style={[styles.liquidLayer, { transform: [{ scale: liquidScale }], opacity: liquidOpacity }]} />
             <Animated.View style={[styles.liquidLayer, { transform: [{ scale: Animated.multiply(liquidScale, 0.8) }], opacity: 0.1 }]} />
             <Animated.View style={[styles.mainCircle, { transform: [{ scale: innerScale }] }]}>
                <View style={styles.glassCore} />
             </Animated.View>
          </View>
          <Text style={styles.breathingSubtext}>Breathe with the flow</Text>
        </View>

        <View style={[styles.card, styles.stressCard]}>
          <Text style={styles.cardLabel}>VITALS</Text>
          <Text style={styles.stressTitle}>Daily Balance</Text>
          <View style={styles.balanceVisual}>
             <View style={styles.balanceBar}>
                <View style={[styles.balanceProgress, { width: '65%' }]} />
             </View>
          </View>
          <Text style={styles.stressValue}>65% Calm</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Daily Metrics</Text>
      <View style={styles.metricsGrid}>
        <MetricRing label="Sleep" value="7.2h" progress={70} />
        <MetricRing label="Steps" value="6.4k" progress={64} />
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
    paddingBottom: 140,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 48,
  },
  greeting: {
    fontSize: 42,
    fontFamily: 'Manrope-Light',
    color: Colors.primary,
    letterSpacing: -1,
  },
  name: {
    fontSize: 42,
    fontFamily: 'Manrope-Bold',
    color: Colors.primary,
    letterSpacing: -1,
    marginTop: -8,
  },
  iconBtn: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: Colors.surfaceContainerLow,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bentoGrid: {
    flexDirection: 'row',
    gap: 20,
    marginBottom: 48,
  },
  card: {
    borderRadius: 40,
    padding: 24,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.05,
    shadowRadius: 40,
    elevation: 5,
  },
  breathingCard: {
    flex: 1.2,
    backgroundColor: Colors.surfaceContainerLowest,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  cardLabel: {
    fontSize: 10,
    fontWeight: '800',
    color: Colors.outline,
    letterSpacing: 2,
    marginBottom: 8,
    opacity: 0.5,
  },
  cardTitle: {
    fontSize: 18,
    fontFamily: 'Manrope-SemiBold',
    color: Colors.primary,
    marginBottom: 32,
  },
  breathingContainer: {
    width: 140,
    height: 140,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 32,
  },
  liquidLayer: {
    position: 'absolute',
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: Colors.primary,
  },
  mainCircle: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.8)',
  },
  glassCore: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: Colors.primary,
    opacity: 0.2,
  },
  breathingSubtext: {
    fontSize: 12,
    color: Colors.onSurfaceVariant,
    opacity: 0.6,
    fontStyle: 'italic',
  },
  stressCard: {
    flex: 0.8,
    backgroundColor: Colors.surfaceContainerLow,
    justifyContent: 'space-between',
  },
  stressTitle: {
    fontSize: 20,
    fontFamily: 'Manrope-Bold',
    color: Colors.onSurface,
  },
  balanceVisual: {
    marginVertical: 20,
  },
  balanceBar: {
    height: 60,
    width: '100%',
    backgroundColor: 'rgba(255,255,255,0.5)',
    borderRadius: 20,
    overflow: 'hidden',
    justifyContent: 'flex-end',
  },
  balanceProgress: {
    height: '65%',
    backgroundColor: Colors.primary,
    opacity: 0.2,
    borderRadius: 20,
  },
  stressValue: {
    fontSize: 14,
    fontWeight: 'bold',
    color: Colors.primary,
  },
  sectionTitle: {
    fontSize: 24,
    fontFamily: 'Manrope-Bold',
    color: Colors.primary,
    marginBottom: 28,
  },
  metricsGrid: {
    flexDirection: 'row',
    gap: 16,
  },
});

export default Dashboard;
