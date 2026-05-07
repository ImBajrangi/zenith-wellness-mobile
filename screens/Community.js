import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Users, Trophy, MessageCircle, Heart, Share2, Plus } from 'lucide-react-native';
import { Colors } from '../theme/colors';

const Community = () => {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Community</Text>
        <TouchableOpacity style={styles.plusBtn}>
           <Plus size={24} color={Colors.primary} />
        </TouchableOpacity>
      </View>

      <View style={styles.milestoneCard}>
        <View style={styles.badgeContainer}>
           <Trophy size={20} color="white" />
        </View>
        <Text style={styles.milestoneTag}>MILESTONE REACHED</Text>
        <Text style={styles.milestoneTitle}>10,000 Collective Breaths</Text>
        <Text style={styles.milestoneDesc}>Our community just hit a major mindfulness goal together.</Text>
        
        <View style={styles.interactions}>
           <View style={styles.interactionItem}>
              <Heart size={18} color="white" fill="white" opacity={0.8} />
              <Text style={styles.interactionText}>1.2k</Text>
           </View>
           <View style={styles.interactionItem}>
              <MessageCircle size={18} color="white" opacity={0.8} />
              <Text style={styles.interactionText}>84</Text>
           </View>
           <Share2 size={18} color="white" opacity={0.8} style={{ marginLeft: 'auto' }} />
        </View>
      </View>

      <Text style={styles.sectionTitle}>Active Circles</Text>
      <View style={styles.circlesList}>
        {renderCircle('Morning Zen', '1.2k members', Colors.primary)}
        {renderCircle('Sleep Deep', '850 members', Colors.secondary)}
        {renderCircle('Digital Detox', '2.1k members', Colors.primaryContainer)}
      </View>

      <Text style={styles.sectionTitle}>Popular Today</Text>
      <View style={styles.feedCard}>
         <View style={styles.feedHeader}>
            <View style={styles.avatar} />
            <View>
               <Text style={styles.userName}>Marcus Aurelius</Text>
               <Text style={styles.userSub}>Mindfulness Guide</Text>
            </View>
         </View>
         <Text style={styles.feedText}>Consistency is better than perfection. 5 minutes every day beats 60 minutes once a week.</Text>
         <View style={styles.feedActions}>
            <View style={styles.actionItem}>
               <Heart size={20} color={Colors.outline} />
               <Text style={styles.actionText}>420</Text>
            </View>
            <View style={styles.actionItem}>
               <MessageCircle size={20} color={Colors.outline} />
               <Text style={styles.actionText}>12</Text>
            </View>
         </View>
      </View>
    </ScrollView>
  );
};

const renderCircle = (name, members, color) => (
  <TouchableOpacity style={styles.circleItem}>
    <View style={[styles.circleIcon, { backgroundColor: color + '20' }]}>
       <Users size={20} color={color} />
    </View>
    <View style={styles.circleInfo}>
       <Text style={styles.circleName}>{name}</Text>
       <Text style={styles.circleMembers}>{members}</Text>
    </View>
    <Text style={styles.chevron}>{'>'}</Text>
  </TouchableOpacity>
);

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
    fontSize: 28,
    fontFamily: 'Manrope-Bold',
    color: Colors.primary,
  },
  plusBtn: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: Colors.surfaceContainerLow,
    justifyContent: 'center',
    alignItems: 'center',
  },
  milestoneCard: {
    backgroundColor: Colors.primary,
    borderRadius: 32,
    padding: 32,
    marginBottom: 40,
  },
  badgeContainer: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  milestoneTag: {
    fontSize: 10,
    fontWeight: 'bold',
    color: 'white',
    opacity: 0.7,
    letterSpacing: 2,
    marginBottom: 4,
  },
  milestoneTitle: {
    fontSize: 24,
    fontFamily: 'Manrope-Bold',
    color: 'white',
    marginBottom: 8,
  },
  milestoneDesc: {
    fontSize: 14,
    color: 'white',
    opacity: 0.8,
    lineHeight: 22,
    marginBottom: 24,
  },
  interactions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
  },
  interactionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  interactionText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  sectionTitle: {
    fontSize: 20,
    fontFamily: 'Manrope-Bold',
    color: Colors.onSurface,
    marginBottom: 24,
  },
  circlesList: {
    gap: 12,
    marginBottom: 40,
  },
  circleItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surfaceContainerLow,
    padding: 16,
    borderRadius: 24,
  },
  circleIcon: {
    width: 48,
    height: 48,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  circleInfo: {
    flex: 1,
  },
  circleName: {
    fontSize: 14,
    fontFamily: 'Manrope-Bold',
    color: Colors.onSurface,
  },
  circleMembers: {
    fontSize: 12,
    color: Colors.onSurfaceVariant,
  },
  chevron: {
    fontSize: 16,
    color: Colors.outline,
    opacity: 0.5,
  },
  feedCard: {
    backgroundColor: Colors.surfaceContainerLow,
    borderRadius: 32,
    padding: 24,
  },
  feedHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.primaryFixed,
  },
  userName: {
    fontSize: 14,
    fontFamily: 'Manrope-Bold',
    color: Colors.onSurface,
  },
  userSub: {
    fontSize: 12,
    color: Colors.onSurfaceVariant,
  },
  feedText: {
    fontSize: 16,
    color: Colors.onSurface,
    lineHeight: 24,
    marginBottom: 20,
  },
  feedActions: {
    flexDirection: 'row',
    gap: 20,
  },
  actionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  actionText: {
    fontSize: 12,
    color: Colors.outline,
    fontWeight: 'bold',
  },
});

export default Community;
