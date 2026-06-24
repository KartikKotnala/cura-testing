import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Screen, Text, Card } from '../../../src/components/ui';
import { palette, spacing, radius } from '../../../src/theme/tokens';

const MOCK_EVENTS = [
  {
    id: '1',
    date: 'Oct 12, 2025',
    type: 'Consultation',
    doctor: 'Dr. Sharma',
    specialty: 'Cardiologist',
    icon: 'stethoscope-outline',
    description: 'Routine checkup. Blood pressure slightly elevated. Prescribed new medication.',
    color: palette.primary,
  },
  {
    id: '2',
    date: 'Oct 10, 2025',
    type: 'Blood Test',
    doctor: 'City Lab',
    specialty: 'Pathology',
    icon: 'water-outline',
    description: 'Complete Blood Count (CBC) and Lipid Profile. Results show high cholesterol.',
    color: palette.danger,
  },
  {
    id: '3',
    date: 'Sep 04, 2025',
    type: 'MRI Scan',
    doctor: 'City Imaging',
    specialty: 'Radiology',
    icon: 'scan-outline',
    description: 'Lower back MRI. Mild disc bulge at L4-L5.',
    color: palette.warning,
  },
  {
    id: '4',
    date: 'Jan 15, 2024',
    type: 'Surgery',
    doctor: 'Dr. Gupta',
    specialty: 'Orthopedic',
    icon: 'cut-outline',
    description: 'ACL reconstruction surgery (Left knee). Successful procedure.',
    color: palette.success,
  },
  {
    id: '5',
    date: 'Jan 20, 2024',
    type: 'Prescription Update',
    doctor: 'Dr. Gupta',
    specialty: 'Orthopedic',
    icon: 'medical-outline',
    description: 'Pain management and physiotherapy referral added post-surgery.',
    color: palette.textLight,
  }
];

export default function TimelineTab() {
  return (
    <Screen scroll edges={['top']}>
      <View style={styles.header}>
        <Text variant="title">Health Timeline</Text>
        <Text variant="subtitle">Your chronological medical history.</Text>
      </View>

      <View style={styles.content}>
        {MOCK_EVENTS.map((event, index) => {
          const isLast = index === MOCK_EVENTS.length - 1;
          
          return (
            <View key={event.id} style={styles.timelineItem}>
              {/* Left Column: Date & Line */}
              <View style={styles.leftColumn}>
                <View style={styles.dateBubble}>
                  <Text style={styles.dateText}>{event.date.split(',')[0]}</Text>
                  <Text style={styles.yearText}>{event.date.split(',')[1].trim()}</Text>
                </View>
                {!isLast && <View style={styles.line} />}
              </View>

              {/* Right Column: Event Card */}
              <View style={styles.rightColumn}>
                <Card variant="outline" style={styles.eventCard}>
                  <View style={styles.cardHeader}>
                    <View style={[styles.iconBox, { backgroundColor: event.color + '20' }]}>
                      <Ionicons name={event.icon as any} size={20} color={event.color} />
                    </View>
                    <View style={styles.headerText}>
                      <Text style={styles.eventType}>{event.type}</Text>
                      <Text style={styles.doctorText}>{event.doctor} • {event.specialty}</Text>
                    </View>
                  </View>
                  <View style={styles.divider} />
                  <Text style={styles.descriptionText}>{event.description}</Text>
                </Card>
              </View>
            </View>
          );
        })}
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
    paddingBottom: 100, // Make room for tab bar
  },
  timelineItem: {
    flexDirection: 'row',
    marginBottom: 0,
  },
  leftColumn: {
    width: 60,
    alignItems: 'center',
    marginRight: spacing.md,
  },
  dateBubble: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: palette.surfaceMuted,
    paddingVertical: 8,
    width: '100%',
    borderRadius: radius.sm,
    zIndex: 2,
  },
  dateText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: palette.textDark,
    textAlign: 'center',
  },
  yearText: {
    fontSize: 10,
    color: palette.textLight,
  },
  line: {
    width: 2,
    flex: 1,
    backgroundColor: palette.grey,
    marginTop: -4,
    marginBottom: -4,
    zIndex: 1,
  },
  rightColumn: {
    flex: 1,
    paddingBottom: spacing.lg,
  },
  eventCard: {
    padding: spacing.md,
    marginBottom: 0,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.sm,
  },
  headerText: {
    flex: 1,
  },
  eventType: {
    fontSize: 16,
    fontWeight: 'bold',
    color: palette.textDark,
  },
  doctorText: {
    fontSize: 12,
    color: palette.textLight,
    marginTop: 2,
  },
  divider: {
    height: 1,
    backgroundColor: palette.grey,
    marginVertical: spacing.sm,
  },
  descriptionText: {
    fontSize: 14,
    color: palette.textDark,
    lineHeight: 20,
  },
});
