import React, { useState, useRef, useEffect } from 'react';
import { View, StyleSheet, TouchableOpacity, Dimensions, Animated, Platform } from 'react-native';
import { Home, BarChart2, Users, Heart, PenTool } from 'lucide-react-native';
import Dashboard from './screens/Dashboard';
import Insights from './screens/Insights';
import Vitality from './screens/Vitality';
import Community from './screens/Community';
import Journal from './screens/Journal';
import { Colors } from './theme/colors';

const { width } = Dimensions.get('window');
const NAV_WIDTH = Math.min(width - 40, 400);
const TAB_WIDTH = (NAV_WIDTH - 20) / 5;

// Global Tap Highlight Fix for Web
if (Platform.OS === 'web') {
  const style = document.createElement('style');
  style.textContent = `* { -webkit-tap-highlight-color: transparent !important; outline: none !important; }`;
  document.head.append(style);
}

export default function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const scrollX = useRef(new Animated.Value(0)).current;
  const pillWidth = useRef(new Animated.Value(56)).current;
  const pillScaleX = useRef(new Animated.Value(1)).current;
  const pillScaleY = useRef(new Animated.Value(1)).current;

  const tabs = [
    { id: 'dashboard', icon: Home },
    { id: 'insights', icon: BarChart2 },
    { id: 'journal', icon: PenTool },
    { id: 'community', icon: Users },
    { id: 'vitality', icon: Heart },
  ];

  const handlePress = (id, index) => {
    setCurrentPage(id);

    // Subtle Liquid Flow (Refined Squash & Stretch)
    Animated.parallel([
      Animated.spring(scrollX, {
        toValue: index * TAB_WIDTH,
        useNativeDriver: false,
        friction: 7, // Higher friction = less bounce
        tension: 70,
      }),
      Animated.sequence([
        // Subtler Stretch
        Animated.parallel([
          Animated.timing(pillWidth, { toValue: 80, duration: 160, useNativeDriver: false }),
          Animated.timing(pillScaleY, { toValue: 0.9, duration: 160, useNativeDriver: false }),
        ]),
        // Controlled Snap
        Animated.parallel([
          Animated.spring(pillWidth, { toValue: 56, useNativeDriver: false, friction: 8, tension: 50 }),
          Animated.spring(pillScaleY, { toValue: 1, useNativeDriver: false, friction: 8, tension: 80 }),
        ]),
      ]),
    ]).start();
  };

  const handlePressIn = () => {
    Animated.parallel([
      Animated.spring(pillScaleX, { toValue: 1.06, useNativeDriver: false, friction: 8 }),
      Animated.spring(pillScaleY, { toValue: 1.04, useNativeDriver: false, friction: 8 }),
    ]).start();
  };

  const handlePressOut = () => {
    Animated.parallel([
      Animated.spring(pillScaleX, { toValue: 1, useNativeDriver: false, friction: 8 }),
      Animated.spring(pillScaleY, { toValue: 1, useNativeDriver: false, friction: 8 }),
    ]).start();
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard': return <Dashboard />;
      case 'insights': return <Insights />;
      case 'vitality': return <Vitality />;
      case 'community': return <Community />;
      case 'journal': return <Journal />;
      default: return <Dashboard />;
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>{renderPage()}</View>

      <View style={styles.navWrapper}>
        <View style={[styles.navBar, { width: NAV_WIDTH }]}>
          <Animated.View
            style={[
              styles.bubbleContainer,
              { transform: [{ translateX: scrollX }] }
            ]}
          >
            <Animated.View
              style={[
                styles.bubble,
                {
                  width: pillWidth,
                  transform: [
                    { scaleX: pillScaleX },
                    { scaleY: pillScaleY }
                  ]
                }
              ]}
            />
          </Animated.View>

          {tabs.map((tab, index) => {
            const isActive = currentPage === tab.id;
            return (
              <TouchableOpacity
                key={tab.id}
                onPressIn={handlePressIn}
                onPressOut={handlePressOut}
                onPress={() => handlePress(tab.id, index)}
                style={styles.tab}
                activeOpacity={1}
              >
                <tab.icon
                  size={24}
                  color={isActive ? Colors.primary : Colors.outline}
                  strokeWidth={isActive ? 2.5 : 2}
                />
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.surface },
  content: { flex: 1 },
  navWrapper: {
    position: 'absolute',
    bottom: 34,
    width: '100%',
    alignItems: 'center',
  },
  navBar: {
    flexDirection: 'row',
    height: 72,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderRadius: 36,
    paddingHorizontal: 10,
    alignItems: 'center',
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 15 },
    shadowOpacity: 0.1,
    shadowRadius: 25,
    elevation: 10,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.6)',
  },
  tab: {
    flex: 1,
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
  },
  bubbleContainer: {
    position: 'absolute',
    left: 10,
    width: TAB_WIDTH,
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bubble: {
    height: 52,
    backgroundColor: Colors.primaryFixed,
    borderRadius: 26,
  },
});
