import React from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity } from 'react-native';
import { Plus, Edit3, Calendar } from 'lucide-react-native';
import { Colors } from '../theme/colors';

const Journal = () => {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Journal</Text>
        <TouchableOpacity style={styles.calendarBtn}>
           <Calendar size={24} color={Colors.primary} />
        </TouchableOpacity>
      </View>

      <View style={styles.promptCard}>
        <Text style={styles.promptTag}>DAILY PROMPT</Text>
        <Text style={styles.promptTitle}>What made you feel truly present today?</Text>
        <TouchableOpacity style={styles.writeBtn}>
           <Text style={styles.writeBtnText}>Reflect now</Text>
           <Edit3 size={18} color="white" />
        </TouchableOpacity>
      </View>

      <Text style={styles.sectionTitle}>Previous Entries</Text>
      
      <View style={styles.entryCard}>
        <View style={styles.entryHeader}>
           <Text style={styles.entryDate}>MAY 07 • 8:30 AM</Text>
           <View style={styles.moodDot} />
        </View>
        <Text style={styles.entryText}>Started the morning with a deep meditation. Feeling a sense of clarity I haven't felt in weeks...</Text>
      </View>

      <View style={styles.entryCard}>
        <View style={styles.entryHeader}>
           <Text style={styles.entryDate}>MAY 06 • 10:15 PM</Text>
           <View style={[styles.moodDot, { backgroundColor: Colors.secondary }]} />
        </View>
        <Text style={styles.entryText}>Gratitude for the quiet moments today. The sunset was particularly vibrant.</Text>
      </View>

      <TouchableOpacity style={styles.fab}>
         <Plus size={32} color="white" />
      </TouchableOpacity>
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
    alignItems: 'center',
    marginBottom: 40,
  },
  headerTitle: {
    fontSize: 32,
    fontFamily: 'Manrope-Bold',
    color: Colors.primary,
  },
  calendarBtn: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: Colors.surfaceContainerLow,
    justifyContent: 'center',
    alignItems: 'center',
  },
  promptCard: {
    backgroundColor: Colors.primary,
    borderRadius: 32,
    padding: 32,
    marginBottom: 48,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.2,
    shadowRadius: 30,
    elevation: 10,
  },
  promptTag: {
    fontSize: 10,
    fontWeight: 'bold',
    color: 'white',
    opacity: 0.7,
    letterSpacing: 2,
    marginBottom: 8,
  },
  promptTitle: {
    fontSize: 24,
    fontFamily: 'Manrope-Bold',
    color: 'white',
    lineHeight: 32,
    marginBottom: 24,
  },
  writeBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: 'rgba(255,255,255,0.15)',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 100,
    alignSelf: 'flex-start',
  },
  writeBtnText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 14,
  },
  sectionTitle: {
    fontSize: 20,
    fontFamily: 'Manrope-Bold',
    color: Colors.onSurface,
    marginBottom: 24,
  },
  entryCard: {
    backgroundColor: Colors.surfaceContainerLow,
    borderRadius: 24,
    padding: 24,
    marginBottom: 16,
  },
  entryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  entryDate: {
    fontSize: 10,
    fontWeight: 'bold',
    color: Colors.outline,
    letterSpacing: 1,
  },
  moodDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.primaryFixed,
  },
  entryText: {
    fontSize: 16,
    color: Colors.onSurfaceVariant,
    lineHeight: 24,
    fontFamily: 'Manrope-Medium',
  },
  fab: {
    position: 'absolute',
    bottom: 0,
    right: 24,
    width: 64,
    height: 64,
    borderRadius: 20,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 8,
  },
});

export default Journal;
