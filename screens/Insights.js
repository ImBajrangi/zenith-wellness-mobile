import React from 'react';
import { View, Text, StyleSheet, ScrollView, Dimensions, TouchableOpacity } from 'react-native';
import Svg, { Path, Circle } from 'react-native-svg';
import { Info, Clock, Zap } from 'lucide-react-native';
import { Colors } from '../theme/colors';

const { width } = Dimensions.get('window');

const Insights = () => {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
         <Text style={styles.headerTitle}>Sleep Insights</Text>
         <TouchableOpacity style={styles.infoBtn}>
            <Info size={20} color={Colors.outline} />
         </TouchableOpacity>
      </View>

      <View style={styles.scoreSection}>
        <View style={styles.scoreCircleContainer}>
          <Svg height="220" width="220" viewBox="0 0 240 240">
            <Circle
              cx="120" cy="120" r="100"
              stroke={Colors.surfaceContainerHighest}
              strokeWidth="12" fill="none"
              opacity="0.2"
            />
            <Circle
              cx="120" cy="120" r="100"
              stroke={Colors.primary}
              strokeWidth="12" fill="none"
              strokeDasharray="628"
              strokeDashoffset={628 * (1 - 84/100)}
              strokeLinecap="round"
              transform="rotate(-90 120 120)"
            />
          </Svg>
          <View style={styles.scoreTextOverlay}>
             <Text style={styles.scoreValue}>84</Text>
             <Text style={styles.scoreLabel}>SLEEP SCORE</Text>
          </View>
        </View>
        <Text style={styles.scoreTagline}>Restorative Sleep Detected</Text>
      </View>

      <View style={styles.chartSection}>
        <Text style={styles.sectionTitle}>Sleep Stages</Text>
        <View style={styles.chartContainer}>
           <Svg height="160" width="100%" viewBox="0 0 400 160">
             {/* REM */}
             <Path d="M0,160 L0,80 C50,70 100,100 150,90 C200,80 250,60 300,80 C350,100 400,70 400,70 L400,160 Z" fill={Colors.primary} opacity="0.1" />
             {/* Deep */}
             <Path d="M0,160 L0,120 C50,110 100,130 150,120 C200,110 250,100 300,115 C350,125 400,110 400,110 L400,160 Z" fill={Colors.primary} opacity="0.3" />
             {/* Light */}
             <Path d="M0,160 L0,145 C50,140 100,150 150,143 C200,135 250,145 300,140 C350,135 400,143 400,143 L400,160 Z" fill={Colors.primary} />
           </Svg>
           <View style={styles.chartLabels}>
             <Text style={styles.chartTime}>11 PM</Text>
             <Text style={styles.chartTime}>3 AM</Text>
             <Text style={styles.chartTime}>7 AM</Text>
           </View>
        </View>

        <View style={styles.legend}>
           {renderLegend('REM', '22%', Colors.primary + '20')}
           {renderLegend('Deep', '45%', Colors.primary + '50')}
           {renderLegend('Light', '33%', Colors.primary)}
        </View>
      </View>

      <View style={styles.statsGrid}>
         <View style={styles.statCard}>
            <Clock size={20} color={Colors.primary} />
            <Text style={styles.statVal}>7h 20m</Text>
            <Text style={styles.statLabel}>DURATION</Text>
         </View>
         <View style={styles.statCard}>
            <Zap size={20} color={Colors.secondary} />
            <Text style={styles.statVal}>92%</Text>
            <Text style={styles.statLabel}>EFFICIENCY</Text>
         </View>
      </View>
    </ScrollView>
  );
};

const renderLegend = (label, val, color) => (
  <View style={styles.legendItem}>
     <View style={[styles.legendDot, { backgroundColor: color }]} />
     <Text style={styles.legendText}>{label}</Text>
     <Text style={styles.legendVal}>{val}</Text>
  </View>
);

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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 40,
  },
  headerTitle: {
    fontSize: 28,
    fontFamily: 'Manrope-Bold',
    color: Colors.primary,
  },
  infoBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.surfaceContainerLow,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scoreSection: {
    alignItems: 'center',
    marginBottom: 48,
  },
  scoreCircleContainer: {
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  scoreTextOverlay: {
    position: 'absolute',
    alignItems: 'center',
  },
  scoreValue: {
    fontSize: 64,
    fontFamily: 'Manrope-ExtraBold',
    color: Colors.onSurface,
    letterSpacing: -2,
  },
  scoreLabel: {
    fontSize: 10,
    fontWeight: 'bold',
    color: Colors.outline,
    letterSpacing: 2,
  },
  scoreTagline: {
    fontSize: 16,
    color: Colors.primary,
    fontFamily: 'Manrope-SemiBold',
    marginTop: 8,
  },
  chartSection: {
    marginBottom: 40,
  },
  sectionTitle: {
    fontSize: 20,
    fontFamily: 'Manrope-Bold',
    color: Colors.onSurface,
    marginBottom: 24,
  },
  chartContainer: {
    backgroundColor: Colors.surfaceContainerLow,
    borderRadius: 32,
    padding: 24,
  },
  chartLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16,
  },
  chartTime: {
    fontSize: 10,
    fontWeight: 'bold',
    color: Colors.outline,
    opacity: 0.6,
  },
  legend: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 24,
    backgroundColor: Colors.surfaceContainerLow,
    padding: 20,
    borderRadius: 24,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  legendDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  legendText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: Colors.outline,
  },
  legendVal: {
    fontSize: 10,
    color: Colors.onSurface,
    fontWeight: 'bold',
  },
  statsGrid: {
    flexDirection: 'row',
    gap: 16,
  },
  statCard: {
    flex: 1,
    backgroundColor: Colors.surfaceContainerLow,
    borderRadius: 24,
    padding: 24,
    gap: 8,
  },
  statVal: {
    fontSize: 22,
    fontFamily: 'Manrope-Bold',
    color: Colors.onSurface,
  },
  statLabel: {
    fontSize: 10,
    fontWeight: 'bold',
    color: Colors.outline,
    letterSpacing: 1,
  },
});

export default Insights;
