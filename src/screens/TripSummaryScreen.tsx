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
import { Ionicons, MaterialCommunityIcons, FontAwesome5 } from '@expo/vector-icons';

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

  const getEventIcon = (eventType: string) => {
    switch (eventType) {
      case 'Marker added':
        return <Ionicons name="location" size={16} color="#16a34a" />;
      case 'Photo note':
        return <Ionicons name="camera" size={16} color="#16a34a" />;
      case 'Trail recorded':
        return <MaterialCommunityIcons name="map-marker-path" size={16} color="#16a34a" />;
      default:
        return <Ionicons name="flag" size={16} color="#16a34a" />;
    }
  };

  const renderEventCard = ({ item }: { item: TripEvent }) => (
    <View style={styles.eventCard}>
      <View style={styles.eventHeader}>
        <View style={styles.eventTimeContainer}>
          <Ionicons name="time-outline" size={16} color="#16a34a" style={styles.timeIcon} />
          <Text style={styles.eventTime}>{item.time}</Text>
        </View>
        <View style={styles.eventTypeBadge}>
          {getEventIcon(item.eventType)}
          <Text style={styles.eventTypeText}>{item.eventType}</Text>
        </View>
      </View>
      <View style={styles.locationContainer}>
        <Ionicons name="navigate" size={14} color="#6B7B6F" style={styles.locationIcon} />
        <Text style={styles.eventLocation}>{item.location}</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#16a34a" />
      
      {/* Header Section */}
      <View style={styles.header}>
        <View style={styles.headerTitleContainer}>
          <MaterialCommunityIcons name="pine-tree" size={28} color="#FFFFFF" style={styles.headerIcon} />
          <Text style={styles.tripName}>{mockTripData.name}</Text>
        </View>
        <View style={styles.dateContainer}>
          <Ionicons name="calendar-outline" size={16} color="#D4E4D6" style={styles.dateIcon} />
          <Text style={styles.dateRange}>{mockTripData.dateRange}</Text>
        </View>
      </View>

      {/* Stats Row */}
      <View style={styles.statsRow}>
        <View style={styles.statItem}>
          <FontAwesome5 name="route" size={24} color="#16a34a" style={styles.statIcon} />
          <Text style={styles.statValue}>{mockTripData.distance}</Text>
          <Text style={styles.statLabel}>Distance</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Ionicons name="location-sharp" size={24} color="#16a34a" style={styles.statIcon} />
          <Text style={styles.statValue}>{mockTripData.waypoints}</Text>
          <Text style={styles.statLabel}>Waypoints</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <MaterialCommunityIcons name="map" size={24} color="#16a34a" style={styles.statIcon} />
          <Text style={styles.statValue}>{mockTripData.mapPackStatus}</Text>
          <Text style={styles.statLabel}>Map Packs</Text>
        </View>
      </View>

      {/* Events List */}
      <View style={styles.eventsContainer}>
        <View style={styles.sectionTitleContainer}>
          <MaterialCommunityIcons name="clipboard-text-clock" size={22} color="#16a34a" style={styles.sectionIcon} />
          <Text style={styles.sectionTitle}>Trip Events</Text>
        </View>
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
        <Ionicons name="add-circle" size={20} color="#FFFFFF" style={styles.fabIcon} />
        <Text style={styles.fabText}>Add Marker</Text>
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
            <MaterialCommunityIcons name="map-marker-plus" size={48} color="#16a34a" style={styles.modalIcon} />
            <Text style={styles.modalTitle}>Add New Marker</Text>
            <Text style={styles.modalSubtitle}>
              Modal functionality would go here
            </Text>
            <Pressable
              style={styles.closeButton}
              onPress={() => setModalVisible(false)}
            >
              <Ionicons name="close-circle" size={20} color="#FFFFFF" style={styles.closeIcon} />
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
  headerTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  headerIcon: {
    marginRight: 12,
  },
  tripName: {
    fontSize: 24,
    fontWeight: '700',
    color: '#FFFFFF',
    flex: 1,
  },
  dateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dateIcon: {
    marginRight: 6,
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
  statIcon: {
    marginBottom: 8,
  },
  statValue: {
    fontSize: 14,
    fontWeight: '700',
    color: '#16a34a',
    marginBottom: 4,
    textAlign: 'center',
    paddingHorizontal: 4,
    flexWrap: 'wrap',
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
  sectionTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionIcon: {
    marginRight: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#16a34a',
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
  eventTimeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  timeIcon: {
    marginRight: 4,
  },
  eventTime: {
    fontSize: 14,
    fontWeight: '600',
    color: '#16a34a',
  },
  eventTypeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E8F3E9',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    gap: 4,
  },
  eventTypeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#4A7C4E',
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  locationIcon: {
    marginRight: 4,
    marginTop: 3,
  },
  eventLocation: {
    fontSize: 14,
    color: '#6B7B6F',
    lineHeight: 20,
    flex: 1,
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
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  fabPressed: {
    backgroundColor: '#15803d',
    elevation: 3,
  },
  fabIcon: {
    marginRight: 4,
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
  modalIcon: {
    marginBottom: 16,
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
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#16a34a',
    paddingHorizontal: 32,
    paddingVertical: 12,
    borderRadius: 8,
    gap: 8,
  },
  closeIcon: {
    marginRight: 4,
  },
  closeButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default TripSummaryScreen;