import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import GlobalStyles from '../styles/GlobalStyles';

const NotificationScreen = ({ route, navigation }) => {
  const { event } = route.params || {};

  const handleMarkAsDone = () => {
    // Handle marking as done logic
    navigation.goBack();
  };

  const handleSnooze = () => {
    // Handle snooze logic
    navigation.goBack();
  };

  if (!event) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text>No event data</Text>
      </View>
    );
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const formatTime = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    });
  };

  return (
    <View style={{ 
      flex: 1, 
      backgroundColor: 'rgba(0,0,0,0.5)', 
      justifyContent: 'center', 
      alignItems: 'center',
      padding: 20 
    }}>
      <View style={[GlobalStyles.card, { width: '100%', maxWidth: 350 }]}>
        <View style={{ alignItems: 'center', marginBottom: 20 }}>
          <View style={{ 
            width: 60, 
            height: 60, 
            borderRadius: 30, 
            backgroundColor: '#3B82F6',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: 16
          }}>
            <Ionicons name="notifications" size={30} color="#FFFFFF" />
          </View>
          <Text style={{ fontSize: 20, fontWeight: 'bold', color: '#111827' }}>
            Reminder
          </Text>
        </View>

        <View style={{ marginBottom: 24 }}>
          <Text style={{ 
            fontSize: 18, 
            fontWeight: '600', 
            color: '#111827',
            textAlign: 'center',
            marginBottom: 8
          }}>
            {event.title}
          </Text>
          <Text style={{ 
            color: '#6B7280',
            textAlign: 'center'
          }}>
            {formatDate(event.dateTime)}
          </Text>
          <Text style={{ 
            color: '#6B7280',
            textAlign: 'center'
          }}>
            {formatTime(event.dateTime)}
          </Text>
        </View>

        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <TouchableOpacity
            style={[GlobalStyles.secondaryButton, { flex: 1, marginRight: 8 }]}
            onPress={handleSnooze}
          >
            <Text style={GlobalStyles.secondaryButtonText}>Snooze 10 mins</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[GlobalStyles.primaryButton, { flex: 1, marginLeft: 8 }]}
            onPress={handleMarkAsDone}
          >
            <Text style={GlobalStyles.buttonText}>Mark as Done</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default NotificationScreen;