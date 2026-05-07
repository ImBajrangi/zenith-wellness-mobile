import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch } from 'react-native';
import { User, Bell, Shield, HelpCircle, ChevronRight, LogOut } from 'lucide-react-native';
import { Colors } from '../theme/colors';

const Settings = () => {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Settings</Text>
      </View>

      <View style={styles.profileCard}>
        <View style={styles.avatar}>
           <User size={32} color={Colors.primary} />
        </View>
        <View style={styles.profileInfo}>
           <Text style={styles.userName}>Sarah Jenkins</Text>
           <Text style={styles.userStatus}>Zenith Pro Member</Text>
        </View>
        <TouchableOpacity style={styles.editBtn}>
           <Text style={styles.editBtnText}>Edit</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Preferences</Text>
        <View style={styles.list}>
          {renderSettingItem('Notifications', Bell, true)}
          {renderSettingItem('Privacy Mode', Shield, false)}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Support</Text>
        <View style={styles.list}>
          <TouchableOpacity style={styles.listItem}>
            <View style={styles.itemLeft}>
              <View style={styles.iconBox}>
                <HelpCircle size={20} color={Colors.outline} />
              </View>
              <Text style={styles.itemText}>Help Center</Text>
            </View>
            <ChevronRight size={20} color={Colors.outline} opacity={0.5} />
          </TouchableOpacity>
          <TouchableOpacity style={[styles.listItem, { borderBottomWidth: 0 }]}>
            <View style={styles.itemLeft}>
              <View style={[styles.iconBox, { backgroundColor: '#fee2e2' }]}>
                <LogOut size={20} color="#ef4444" />
              </View>
              <Text style={[styles.itemText, { color: '#ef4444' }]}>Log Out</Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>

      <Text style={styles.version}>Version 1.0.4 (Build 240)</Text>
    </ScrollView>
  );
};

const renderSettingItem = (label, Icon, value) => (
  <View style={styles.listItem}>
    <View style={styles.itemLeft}>
      <View style={styles.iconBox}>
        <Icon size={20} color={Colors.outline} />
      </View>
      <Text style={styles.itemText}>{label}</Text>
    </View>
    <Switch 
      value={value} 
      trackColor={{ false: Colors.surfaceContainerHighest, true: Colors.primary }}
      thumbColor="white"
    />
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
    marginBottom: 40,
  },
  headerTitle: {
    fontSize: 32,
    fontFamily: 'Manrope-Bold',
    color: Colors.primary,
  },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surfaceContainerLowest,
    padding: 24,
    borderRadius: 32,
    marginBottom: 40,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.05,
    shadowRadius: 20,
    elevation: 3,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: Colors.primaryFixed,
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileInfo: {
    flex: 1,
    marginLeft: 20,
  },
  userName: {
    fontSize: 18,
    fontFamily: 'Manrope-Bold',
    color: Colors.onSurface,
  },
  userStatus: {
    fontSize: 12,
    color: Colors.onSurfaceVariant,
    opacity: 0.7,
  },
  editBtn: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 100,
    backgroundColor: Colors.surfaceContainerLow,
  },
  editBtnText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: Colors.primary,
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '900',
    color: Colors.outline,
    letterSpacing: 2,
    marginBottom: 16,
    opacity: 0.6,
  },
  list: {
    backgroundColor: Colors.surfaceContainerLow,
    borderRadius: 32,
    paddingHorizontal: 12,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    paddingHorizontal: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.05)',
  },
  itemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
  },
  itemText: {
    fontSize: 16,
    fontFamily: 'Manrope-SemiBold',
    color: Colors.onSurface,
  },
  version: {
    textAlign: 'center',
    fontSize: 10,
    color: Colors.outline,
    opacity: 0.4,
    marginTop: 20,
    letterSpacing: 1,
  },
});

export default Settings;
