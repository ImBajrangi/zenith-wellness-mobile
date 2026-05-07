import React, { useRef } from 'react';
import { View, Text, StyleSheet, ScrollView, Animated, Dimensions, TouchableOpacity } from 'react-native';
import { Bell, Play, Moon, Footprints, Heart, Zap } from 'lucide-react-native';
import { Colors } from '../theme/colors';
import MetricRing from '../components/MetricRing';

const { width } = Dimensions.get('window');

export default function Dashboard() {
  const scrollY = useRef(new Animated.Value(0)).current;

  // Interpolations for Header
  const headerOpacity = scrollY.interpolate({
    inputRange: [0, 100],
    outputRange: [1, 0],
    extrapolate: 'clamp',
  });

  const headerTranslateY = scrollY.interpolate({
    inputRange: [0, 100],
    outputRange: [0, -20],
    extrapolate: 'clamp',
  });

  // Interpolations for Hero Card
  const heroScale = scrollY.interpolate({
    inputRange: [-100, 0, 150],
    outputRange: [1.1, 1, 0.95],
    extrapolate: 'clamp',
  });

  const renderMetric = (label, value, icon, color, subtext, index) => {
    // Each card reacts slightly differently for a staggered feel
    const cardY = scrollY.interpolate({
      inputRange: [0, 300],
      outputRange: [0, -10 * (index + 1)],
      extrapolate: 'clamp',
    });

    return (
      <Animated.View 
        key={label}
        style={[
          styles.metricCard,
          { transform: [{ translateY: cardY }] }
        ]}
      >
        <View style={styles.metricHeader}>
          <MetricRing progress={0.65} size={60} strokeWidth={6} color={color} value={value} />
        </View>
        <Text style={styles.metricLabel}>{label}</Text>
        <Text style={styles.metricSubtext}>{subtext}</Text>
      </Animated.View>
    );
  };

  return (
    <View style={styles.container}>
      <Animated.ScrollView
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: true }
        )}
        scrollEventThrottle={16}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header Section */}
        <Animated.View style={[styles.header, { opacity: headerOpacity, transform: [{ translateY: headerTranslateY }] }]}>
          <View>
            <Text style={styles.greeting}>Good morning,</Text>
            <Text style={styles.name}>Sarah</Text>
          </View>
          <TouchableOpacity style={styles.iconButton}>
            <Bell size={24} color={Colors.onSurface} />
          </TouchableOpacity>
        </Animated.View>

        {/* Hero Section */}
        <Animated.View style={[styles.heroCard, { transform: [{ scale: heroScale }] }]}>
          <View style={styles.heroContent}>
            <View>
              <Text style={styles.heroTag}>MINDFULNESS</Text>
              <Text style={styles.heroTitle}>Liquid Breath</Text>
            </View>
            <View style={styles.breathingContainer}>
              <View style={[styles.breathingCircle, styles.breathingCircleOuter]} />
              <View style={[styles.breathingCircle, styles.breathingCircleInner]} />
            </View>
            <Text style={styles.heroSubtitle}>Breathe with the flow</Text>
          </View>
          <View style={styles.vitalsPreview}>
            <Text style={styles.vitalsTag}>VITALS</Text>
            <Text style={styles.vitalsTitle}>Daily Balance</Text>
            <View style={styles.vitalsBarContainer}>
              <View style={styles.vitalsBar} />
            </View>
            <Text style={styles.vitalsValue}>65% Calm</Text>
          </View>
        </Animated.View>

        <Text style={styles.sectionTitle}>Daily Metrics</Text>
        
        {/* Metrics Grid */}
        <View style={styles.metricsGrid}>
          {renderMetric('SLEEP', '7.2h', Moon, '#55624d', 'Restorative', 0)}
          {renderMetric('STEPS', '6.4k', Footprints, '#755754', 'Active', 1)}
        </View>

        <View style={styles.metricsGrid}>
          {renderMetric('HEART', '72', Heart, '#98a68e', 'Stable', 2)}
          {renderMetric('ENERGY', '84%', Zap, '#fed7d2', 'High', 3)}
        </View>
        
        {/* Bottom Padding for Nav */}
        <View style={{ height: 120 }} />
      </Animated.ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.surface,
  },
  scrollContent: {
    padding: 24,
    paddingTop: 60,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 32,
  },
  greeting: {
    fontSize: 28,
    fontFamily: 'Manrope',
    color: Colors.onSurface,
    opacity: 0.8,
  },
  name: {
    fontSize: 32,
    fontFamily: 'Manrope',
    fontWeight: '700',
    color: Colors.onSurface,
  },
  iconButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.surfaceContainerHigh,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroCard: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 32,
    padding: 24,
    marginBottom: 32,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.1,
    shadowRadius: 30,
    elevation: 8,
  },
  heroContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  heroTag: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 2,
    color: Colors.outline,
    marginBottom: 8,
  },
  heroTitle: {
    fontSize: 20,
    fontFamily: 'Manrope',
    color: Colors.onSurface,
  },
  breathingContainer: {
    width: 120,
    height: 120,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 20,
  },
  breathingCircle: {
    position: 'absolute',
    borderRadius: 60,
    backgroundColor: Colors.primary,
  },
  breathingCircleOuter: {
    width: 100,
    height: 100,
    opacity: 0.1,
  },
  breathingCircleInner: {
    width: 40,
    height: 40,
    opacity: 0.3,
  },
  heroSubtitle: {
    fontSize: 12,
    color: Colors.outline,
    fontStyle: 'italic',
  },
  vitalsPreview: {
    flex: 1,
    paddingLeft: 24,
    borderLeftWidth: 1,
    borderLeftColor: Colors.surfaceContainerLow,
    justifyContent: 'center',
  },
  vitalsTag: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 2,
    color: Colors.outline,
    marginBottom: 16,
  },
  vitalsTitle: {
    fontSize: 18,
    fontFamily: 'Manrope',
    marginBottom: 20,
  },
  vitalsBarContainer: {
    height: 32,
    backgroundColor: Colors.surfaceContainerLow,
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 12,
  },
  vitalsBar: {
    width: '65%',
    height: '100%',
    backgroundColor: Colors.surfaceDim,
    borderRadius: 16,
  },
  vitalsValue: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.onSurface,
  },
  sectionTitle: {
    fontSize: 22,
    fontFamily: 'Manrope',
    fontWeight: '700',
    color: Colors.onSurface,
    marginBottom: 20,
  },
  metricsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  metricCard: {
    width: (width - 64) / 2,
    backgroundColor: '#fff',
    borderRadius: 24,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.05,
    shadowRadius: 20,
    elevation: 4,
  },
  metricHeader: {
    marginBottom: 12,
    alignItems: 'center',
  },
  metricLabel: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.5,
    color: Colors.outline,
    marginBottom: 4,
    textAlign: 'center',
  },
  metricSubtext: {
    fontSize: 12,
    color: Colors.outline,
    textAlign: 'center',
  },
});
