import React, { useState, useContext } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TextInput,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { StreamContext } from '../context/StreamContext';
import { COLORS } from '../styles/colors';

const StreamSetupScreen = ({ navigation, route }) => {
  const { platform } = route.params;
  const context = useContext(StreamContext);
  const [username, setUsername] = useState('');
  const [viewers, setViewers] = useState('50');

  const handleGoLive = () => {
    if (username.trim()) {
      context.initializeStream(platform, username, parseInt(viewers) || 50);
      navigation.navigate('Live');
    }
  };

  const presets = [
    { label: 'Low', value: 10 },
    { label: 'Medium', value: 50 },
    { label: 'High', value: 200 },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>

        <View style={styles.header}>
          <Text style={styles.icon}>{platform.icon}</Text>
          <Text style={styles.title}>Stream Setup</Text>
          <Text style={styles.subtitle}>on {platform.name}</Text>
        </View>

        <View style={styles.form}>
          <View style={styles.formGroup}>
            <Text style={styles.label}>Display Name</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your username"
              placeholderTextColor={COLORS.gray}
              value={username}
              onChangeText={setUsername}
            />
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Viewer Count</Text>
            <TextInput
              style={styles.input}
              placeholder="50"
              placeholderTextColor={COLORS.gray}
              value={viewers}
              onChangeText={setViewers}
              keyboardType="number-pad"
            />
            <View style={styles.presets}>
              {presets.map((preset) => (
                <TouchableOpacity
                  key={preset.label}
                  style={[
                    styles.presetButton,
                    parseInt(viewers) === preset.value &&
                      styles.presetButtonActive,
                  ]}
                  onPress={() => setViewers(preset.value.toString())}
                >
                  <Text
                    style={[
                      styles.presetText,
                      parseInt(viewers) === preset.value &&
                        styles.presetTextActive,
                    ]}
                  >
                    {preset.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>

        <TouchableOpacity
          style={styles.goLiveButton}
          onPress={handleGoLive}
          activeOpacity={0.8}
        >
          <Text style={styles.goLiveButtonText}>Go Live</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    flexGrow: 1,
    padding: 16,
  },
  backButton: {
    marginBottom: 24,
  },
  backText: {
    color: COLORS.primary,
    fontSize: 16,
    fontWeight: '600',
  },
  header: {
    alignItems: 'center',
    marginBottom: 32,
  },
  icon: {
    fontSize: 48,
    marginBottom: 12,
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
  form: {
    marginBottom: 32,
  },
  formGroup: {
    marginBottom: 24,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.white,
    marginBottom: 8,
  },
  input: {
    backgroundColor: COLORS.darkGray,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    color: COLORS.white,
    fontSize: 16,
    marginBottom: 8,
  },
  presets: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  presetButton: {
    flex: 1,
    paddingVertical: 8,
    marginHorizontal: 4,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: COLORS.darkGray,
    alignItems: 'center',
  },
  presetButtonActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  presetText: {
    color: COLORS.gray,
    fontSize: 12,
    fontWeight: '600',
  },
  presetTextActive: {
    color: COLORS.white,
  },
  goLiveButton: {
    backgroundColor: COLORS.primary,
    borderRadius: 8,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 'auto',
  },
  goLiveButtonText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '700',
  },
});

export default StreamSetupScreen;