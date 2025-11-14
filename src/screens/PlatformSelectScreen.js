import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { COLORS } from '../styles/colors';
import { PLATFORMS } from '../utils/platformConfig';

const PlatformSelectScreen = ({ navigation }) => {
  const handlePlatformSelect = (platform) => {
    navigation.navigate('StreamSetup', { platform });
  };

  const renderPlatformCard = ({ item }) => (
    <TouchableOpacity
      style={styles.platformCard}
      onPress={() => handlePlatformSelect(item)}
      activeOpacity={0.8}
    >
      <Text style={styles.platformIcon}>{item.icon}</Text>
      <View style={styles.platformInfo}>
        <Text style={styles.platformName}>{item.name}</Text>
        <Text style={styles.platformDesc}>{item.description}</Text>
      </View>
      <Text style={styles.arrow}>→</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Select Platform</Text>
        <Text style={styles.subtitle}>Choose where to stream</Text>
      </View>
      <FlatList
        data={PLATFORMS}
        renderItem={renderPlatformCard}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        scrollEnabled={false}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.white,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.gray,
  },
  listContent: {
    paddingHorizontal: 16,
  },
  platformCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.darkGray,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  platformIcon: {
    fontSize: 32,
    marginRight: 12,
  },
  platformInfo: {
    flex: 1,
  },
  platformName: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.white,
    marginBottom: 4,
  },
  platformDesc: {
    fontSize: 12,
    color: COLORS.gray,
  },
  arrow: {
    fontSize: 18,
    color: COLORS.primary,
    marginLeft: 8,
  },
});

export default PlatformSelectScreen;