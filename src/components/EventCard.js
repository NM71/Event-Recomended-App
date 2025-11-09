import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import GlobalStyles from '../styles/GlobalStyles';

const EventCard = ({ event, onMarkAsDone, onDelete }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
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
    <View style={GlobalStyles.card}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <View style={{ flex: 1 }}>
          <Text style={{ fontSize: 18, fontWeight: '600', color: '#111827', marginBottom: 8 }}>
            {event.title}
          </Text>
          
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
            <Ionicons name="calendar-outline" size={16} color="#6B7280" />
            <Text style={{ marginLeft: 6, color: '#6B7280' }}>
              {formatDate(event.dateTime)} • {formatTime(event.dateTime)}
            </Text>
          </View>

          {event.description ? (
            <Text style={{ color: '#6B7280', marginBottom: 12 }}>
              {event.description}
            </Text>
          ) : null}
        </View>

        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <View style={[
            GlobalStyles.statusBadge,
            event.status === 'Done' ? GlobalStyles.doneStatus : GlobalStyles.pendingStatus
          ]}>
            <Text style={GlobalStyles.statusText}>
              {event.status === 'Done' ? 'Done' : 'Pending'}
            </Text>
          </View>
          
          <TouchableOpacity 
            onPress={() => onDelete(event.id)}
            style={{ marginLeft: 12 }}
          >
            <Ionicons name="trash-outline" size={20} color="#EF4444" />
          </TouchableOpacity>
        </View>
      </View>

      {event.status === 'Pending' && (
        <TouchableOpacity
          style={[GlobalStyles.secondaryButton, { marginTop: 8 }]}
          onPress={() => onMarkAsDone(event.id)}
        >
          <Text style={GlobalStyles.secondaryButtonText}>Mark as Done</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

export default EventCard;