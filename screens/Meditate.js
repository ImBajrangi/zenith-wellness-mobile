import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, Dimensions } from 'react-native';
import { Colors } from '../theme/colors';

const { width } = Dimensions.get('window');

const Meditate = () => {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Meditate</Text>
      </View>

      <View style={styles.heroCard}>
        <View style={styles.heroOverlay}>
          <Text style={styles.heroTag}>FEATURED SESSION</Text>
          <Text style={styles.heroTitle}>Morning Gratitude</Text>
          <Text style={styles.heroDuration}>12 MIN • SAGE GREEN SERIES</Text>
        </View>
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categories}>
        {['All', 'Sleep', 'Focus', 'Stress', 'Anxiety'].map((cat, i) => (
          <TouchableOpacity key={cat} style={[styles.categoryChip, i === 0 && styles.categoryChipActive]}>
            <Text style={[styles.categoryText, i === 0 && styles.categoryTextActive]}>{cat}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <Text style={styles.sectionTitle}>For You</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll}>
        {renderMeditationCard('Deep Rest', '20 min', Colors.primary)}
        {renderMeditationCard('Mindful Walk', '15 min', Colors.secondary)}
        {renderMeditationCard('Quick Calm', '5 min', Colors.primaryContainer)}
      </ScrollView>

      <Text style={styles.sectionTitle}>Library</Text>
      <View style={styles.libraryGrid}>
        {renderLibraryItem('Zen Basics', '4 Sessions')}
        {renderLibraryItem('Digital Detox', '7 Sessions')}
        {renderLibraryItem('Breath Work', '12 Sessions')}
      </View>
    </ScrollView>
  );
};

const renderMeditationCard = (title, duration, color) => (
  <TouchableOpacity style={[styles.medCard, { backgroundColor: color + '20' }]}>
    <View style={[styles.medImagePlaceholder, { backgroundColor: color }]} />
    <Text style={styles.medTitle}>{title}</Text>
    <Text style={styles.medSub}>{duration}</Text>
  </TouchableOpacity>
);

const renderLibraryItem = (title, count) => (
  <TouchableOpacity style={styles.libraryItem}>
     <View style={styles.libraryIcon} />
     <View>
        <Text style={styles.libraryTitle}>{title}</Text>
        <Text style={styles.librarySub}>{count}</Text>
     </View>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.surface,
  },
  content: {
    paddingBottom: 100,
  },
  header: {
    padding: 24,
    paddingTop: 60,
  },
  headerTitle: {
    fontSize: 32,
    fontFamily: 'Manrope-Bold',
    color: Colors.primary,
  },
  heroCard: {
    width: width - 48,
    height: 240,
    backgroundColor: Colors.primary,
    borderRadius: 32,
    marginHorizontal: 24,
    marginBottom: 32,
    justifyContent: 'flex-end',
    padding: 24,
    overflow: 'hidden',
  },
  heroTag: {
    fontSize: 10,
    fontWeight: 'bold',
    color: 'white',
    opacity: 0.8,
    letterSpacing: 2,
  },
  heroTitle: {
    fontSize: 28,
    fontFamily: 'Manrope-Bold',
    color: 'white',
    marginTop: 4,
  },
  heroDuration: {
    fontSize: 10,
    color: 'white',
    opacity: 0.6,
    marginTop: 4,
    fontWeight: 'bold',
  },
  categories: {
    paddingLeft: 24,
    marginBottom: 32,
  },
  categoryChip: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 100,
    backgroundColor: Colors.surfaceContainerLow,
    marginRight: 12,
  },
  categoryChipActive: {
    backgroundColor: Colors.primary,
  },
  categoryText: {
    fontSize: 14,
    color: Colors.outline,
    fontWeight: 'bold',
  },
  categoryTextActive: {
    color: 'white',
  },
  sectionTitle: {
    fontSize: 22,
    fontFamily: 'Manrope-Bold',
    color: Colors.onSurface,
    marginHorizontal: 24,
    marginBottom: 20,
  },
  horizontalScroll: {
    paddingLeft: 24,
    marginBottom: 40,
  },
  medCard: {
    width: 160,
    padding: 16,
    borderRadius: 24,
    marginRight: 16,
  },
  medImagePlaceholder: {
    width: '100%',
    height: 120,
    borderRadius: 16,
    marginBottom: 12,
    opacity: 0.3,
  },
  medTitle: {
    fontSize: 16,
    fontFamily: 'Manrope-Bold',
    color: Colors.onSurface,
  },
  medSub: {
    fontSize: 12,
    color: Colors.onSurfaceVariant,
    marginTop: 2,
  },
  libraryGrid: {
    paddingHorizontal: 24,
    gap: 16,
  },
  libraryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surfaceContainerLow,
    padding: 16,
    borderRadius: 24,
  },
  libraryIcon: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: Colors.primaryFixed,
    marginRight: 16,
  },
  libraryTitle: {
    fontSize: 16,
    fontFamily: 'Manrope-Bold',
    color: Colors.onSurface,
  },
  librarySub: {
    fontSize: 12,
    color: Colors.onSurfaceVariant,
  },
});

export default Meditate;
