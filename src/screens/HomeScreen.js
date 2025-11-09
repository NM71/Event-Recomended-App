import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import GlobalStyles from '../styles/GlobalStyles';
import EventCard from '../components/EventCard';
import { getEvents, saveEvents } from '../data/events';

const HomeScreen = ({ navigation }) => {
  const [activeTab, setActiveTab] = useState('All');
  const [events, setEvents] = useState([]);

  useEffect(() => {
    loadEvents();
  }, []);

  const loadEvents = async () => {
    const storedEvents = await getEvents();
    setEvents(storedEvents);
  };

  const handleMarkAsDone = async (id) => {
    const updatedEvents = events.map(event => 
      event.id === id ? { ...event, status: 'Done' } : event
    );
    setEvents(updatedEvents);
    await saveEvents(updatedEvents);
  };

  const handleDeleteEvent = (id) => {
    Alert.alert(
      'Delete Event',
      'Are you sure you want to delete this event?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Delete', 
          style: 'destructive',
          onPress: async () => {
            const updatedEvents = events.filter(event => event.id !== id);
            setEvents(updatedEvents);
            await saveEvents(updatedEvents);
          }
        },
      ]
    );
  };

  const filteredEvents = events.filter(event => {
    if (activeTab === 'All') return true;
    if (activeTab === 'Upcoming') return event.status === 'Pending';
    if (activeTab === 'Completed') return event.status === 'Done';
    return true;
  });

  const renderTab = (title, value) => (
    <TouchableOpacity
      style={[
        GlobalStyles.tab,
        activeTab === value ? GlobalStyles.activeTab : GlobalStyles.inactiveTab
      ]}
      onPress={() => setActiveTab(value)}
    >
      <Text style={[
        GlobalStyles.tabText,
        activeTab === value ? GlobalStyles.activeTabText : GlobalStyles.inactiveTabText
      ]}>
        {title}
      </Text>
    </TouchableOpacity>
  );

  return (
    <View style={GlobalStyles.container}>
      <View style={GlobalStyles.tabContainer}>
        {renderTab('All', 'All')}
        {renderTab('Upcoming', 'Upcoming')}
        {renderTab('Completed', 'Completed')}
      </View>

      <FlatList
        data={filteredEvents}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <EventCard
            event={item}
            onMarkAsDone={handleMarkAsDone}
            onDelete={handleDeleteEvent}
          />
        )}
        ListEmptyComponent={
          <View style={{ alignItems: 'center', marginTop: 50 }}>
            <Text style={{ color: '#6B7280', fontSize: 16 }}>
              No events found
            </Text>
          </View>
        }
      />

      <TouchableOpacity
        style={GlobalStyles.floatingButton}
        onPress={() => navigation.navigate('AddEvent')}
      >
        <Ionicons name="add" size={30} color="#FFFFFF" />
      </TouchableOpacity>
    </View>
  );
};

export default HomeScreen;