import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Pressable,
  Modal,
  StatusBar,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

// Mock data types
interface TripEvent {
  id: string;
  time: string;
  eventType: string;
  location: string;
}

interface TripData {
  name: string;
  dateRange: string;
  distance: string;
  waypoints: number;
  mapPackStatus: string;
}

// Mock trip data
const mockTripData: TripData = {
  name: 'Late Season Whitetail Scout',
  dateRange: 'Nov 5–10, 2025',
  distance: '12.4 km',
  waypoints: 8,
  mapPackStatus: '2 downloaded',
};

// Mock events data
const mockEvents: TripEvent[] = [
  {
    id: '1',
    time: '07:42',
    eventType: 'Marker added',
    location: 'Near Main Ridge – 1.2km from camp',
  },
  {
    id: '2',
    time: '09:15',
    eventType: 'Photo note',
    location: 'Oak Grove Trail – 2.8km from camp',
  },
  {
    id: '3',
    time: '11:30',
    eventType: 'Trail recorded',
    location: 'South Ridge Loop – 4.1km from camp',
  },
  {
    id: '4',
    time: '14:20',
    eventType: 'Marker added',
    location: 'Deer Stand Alpha – 3.5km from camp',
  },
  {
    id: '5',
    time: '16:45',
    eventType: 'Photo note',
    location: 'Creek Crossing – 5.2km from camp',
  },
  {
    id: '6',
    time: '18:10',
    eventType: 'Marker added',
    location: 'Evening Watch Point – 1.8km from camp',
  },
];

const TripSummaryScreen: React.FC = () => {
  const [modalVisible, setModalVisible] = useState(false);
  const insets = useSafeAreaInsets();

  const renderEventCard = ({ item }: { item: TripEvent }) => (
    <View style={styles.eventCard}>
      <View style={styles.eventHeader}>
        <Text style={styles.eventTime}>{item.time}</Text>
        <View style={styles.eventTypeBadge}>
          <Text style={styles.eventTypeText}>{item.eventType}</Text>
        </View>
      </View>
      <Text style={styles.eventLocation}>{item.location}</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#16a34a" />
      
      {/* Header Section */}
      <View style={styles.header}>
        <Text style={styles.tripName}>{mockTripData.name}</Text>
        <Text style={styles.dateRange}>{mockTripData.dateRange}</Text>
      </View>

      {/* Stats Row */}
      <View style={styles.statsRow}>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{mockTripData.distance}</Text>
          <Text style={styles.statLabel}>Distance</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{mockTripData.waypoints}</Text>
          <Text style={styles.statLabel}>Waypoints</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{mockTripData.mapPackStatus}</Text>
          <Text style={styles.statLabel}>Map Packs</Text>
        </View>
      </View>

      {/* Events List */}
      <View style={styles.eventsContainer}>
        <Text style={styles.sectionTitle}>Trip Events</Text>
        <FlatList
          data={mockEvents}
          renderItem={renderEventCard}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.eventsList}
          showsVerticalScrollIndicator={false}
        />
      </View>

      {/* Floating Action Button */}
      <Pressable
        style={({ pressed }) => [
          styles.fab,
          { bottom: Math.max(insets.bottom, 16) + 8 },
          pressed && styles.fabPressed,
        ]}
        onPress={() => setModalVisible(true)}
      >
        <Text style={styles.fabText}>+ Add Marker</Text>
      </Pressable>

      {/* Modal Stub */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Add New Marker</Text>
            <Text style={styles.modalSubtitle}>
              Modal functionality would go here
            </Text>
            <Pressable
              style={styles.closeButton}
              onPress={() => setModalVisible(false)}
            >
              <Text style={styles.closeButtonText}>Close</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F1E8',
  },
  header: {
    backgroundColor: '#16a34a',
    paddingHorizontal: 20,
    paddingVertical: 24,
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
  },
  tripName: {
    fontSize: 24,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 6,
  },
  dateRange: {
    fontSize: 16,
    color: '#D4E4D6',
    fontWeight: '400',
  },
  statsRow: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    marginTop: -16,
    borderRadius: 12,
    padding: 16,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 18,
    fontWeight: '700',
    color: '#16a34a',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#6B7B6F',
    fontWeight: '500',
    textAlign: 'center',
  },
  statDivider: {
    width: 1,
    backgroundColor: '#E0E5E0',
    marginHorizontal: 8,
  },
  eventsContainer: {
    flex: 1,
    marginTop: 24,
    paddingHorizontal: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#16a34a',
    marginBottom: 12,
  },
  eventsList: {
    paddingBottom: 100,
  },
  eventCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#7A9F7E',
  },
  eventHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  eventTime: {
    fontSize: 14,
    fontWeight: '600',
    color: '#16a34a',
  },
  eventTypeBadge: {
    backgroundColor: '#E8F3E9',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  eventTypeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#4A7C4E',
  },
  eventLocation: {
    fontSize: 14,
    color: '#6B7B6F',
    lineHeight: 20,
  },
  fab: {
    position: 'absolute',
    right: 24,
    backgroundColor: '#16a34a',
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderRadius: 30,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
  },
  fabPressed: {
    backgroundColor: '#15803d',
    elevation: 3,
  },
  fabText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 24,
    width: '100%',
    maxWidth: 400,
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#16a34a',
    marginBottom: 8,
  },
  modalSubtitle: {
    fontSize: 14,
    color: '#6B7B6F',
    marginBottom: 24,
    textAlign: 'center',
  },
  closeButton: {
    backgroundColor: '#16a34a',
    paddingHorizontal: 32,
    paddingVertical: 12,
    borderRadius: 8,
  },
  closeButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default TripSummaryScreen;
