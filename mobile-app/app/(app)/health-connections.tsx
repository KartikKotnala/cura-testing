import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Switch, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Screen, Text, Card } from '../../src/components/ui';
import { palette, spacing, radius } from '../../src/theme/tokens';

interface ConnectionItemProps {
  name: string;
  icon: keyof typeof Ionicons.glyphMap;
  connected?: boolean;
}

function ConnectionItem({ name, icon, connected = false }: ConnectionItemProps) {
  const [isConnected, setIsConnected] = useState(connected);

  return (
    <View style={styles.connectionItem}>
      <View style={styles.iconBox}>
        <Ionicons name={icon} size={24} color={isConnected ? palette.primary : palette.textLight} />
      </View>
      <View style={styles.connectionInfo}>
        <Text style={styles.connectionName}>{name}</Text>
        <Text style={styles.connectionStatus}>
          {isConnected ? 'Connected' : 'Not Connected'}
        </Text>
      </View>
      <Switch
        value={isConnected}
        onValueChange={setIsConnected}
        trackColor={{ false: palette.grey, true: palette.primary }}
        thumbColor={palette.white}
      />
    </View>
  );
}

export default function HealthConnectionsScreen() {
  return (
    <Screen scroll edges={['top', 'bottom']}>
      <View style={styles.header}>
        <Text variant="title">Health Connections</Text>
        <Text variant="subtitle">Sync data from your devices and apps.</Text>
      </View>

      <View style={styles.content}>
        
        <Text style={styles.sectionTitle}>Platforms</Text>
        <Card variant="outline" style={styles.listCard}>
          <ConnectionItem name="Apple Health" icon="fitness-outline" connected={true} />
          <View style={styles.divider} />
          <ConnectionItem name="Google Health Connect" icon="pulse-outline" />
          <View style={styles.divider} />
          <ConnectionItem name="Samsung Health" icon="heart-outline" />
        </Card>

        <Text style={styles.sectionTitle}>Wearables</Text>
        <Card variant="outline" style={styles.listCard}>
          <ConnectionItem name="Fitbit" icon="watch-outline" />
          <View style={styles.divider} />
          <ConnectionItem name="Garmin" icon="compass-outline" />
          <View style={styles.divider} />
          <ConnectionItem name="Smart Watches" icon="time-outline" connected={true} />
        </Card>

        <Text style={styles.sectionTitle}>Medical Devices</Text>
        <Card variant="outline" style={styles.listCard}>
          <ConnectionItem name="Glucose Monitors" icon="water-outline" />
          <View style={styles.divider} />
          <ConnectionItem name="Blood Pressure Devices" icon="speedometer-outline" connected={true} />
        </Card>

      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: spacing.screen,
    paddingTop: spacing.base,
    paddingBottom: spacing.lg,
  },
  content: {
    paddingHorizontal: spacing.screen,
    paddingBottom: spacing.xl,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: palette.textLight,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: spacing.sm,
    marginTop: spacing.md,
  },
  listCard: {
    padding: 0,
    overflow: 'hidden',
  },
  connectionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    backgroundColor: palette.white,
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 8,
    backgroundColor: palette.surfaceMuted,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  connectionInfo: {
    flex: 1,
  },
  connectionName: {
    fontSize: 16,
    fontWeight: '500',
    color: palette.textDark,
  },
  connectionStatus: {
    fontSize: 12,
    color: palette.textLight,
    marginTop: 2,
  },
  divider: {
    height: 1,
    backgroundColor: palette.grey,
    marginLeft: spacing.md + 40 + spacing.md, // Align with text
  },
});
