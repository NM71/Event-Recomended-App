import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import GlobalStyles from '../styles/GlobalStyles';
import { getEvents, saveEvents } from '../data/events';

const AddEventScreen = ({ navigation, route }) => {
  const [title, setTitle] = useState('');
  const [dateTime, setDateTime] = useState(new Date());
  const [description, setDescription] = useState('');
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);

  const handleSave = async () => {
    if (!title.trim()) {
      Alert.alert('Error', 'Please enter a title for the event');
      return;
    }

    const events = await getEvents();
    const newEvent = {
      id: Date.now().toString(),
      title: title.trim(),
      dateTime: dateTime.toISOString(),
      description: description.trim(),
      status: 'Pending',
    };

    const updatedEvents = [...events, newEvent];
    await saveEvents(updatedEvents);

    Alert.alert('Success', 'Event added successfully', [
      { text: 'OK', onPress: () => navigation.goBack() }
    ]);
  };

  const onDateChange = (event, selectedDate) => {
    setShowDatePicker(false);
    if (selectedDate) {
      setDateTime(selectedDate);
    }
  };

  const onTimeChange = (event, selectedTime) => {
    setShowTimePicker(false);
    if (selectedTime) {
      setDateTime(selectedTime);
    }
  };

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    });
  };

  return (
    <ScrollView style={[GlobalStyles.container, { padding: 16 }]}>
      <Text style={GlobalStyles.label}>Title</Text>
      <TextInput
        style={GlobalStyles.input}
        value={title}
        onChangeText={setTitle}
        placeholder="Enter event title"
      />

      <Text style={GlobalStyles.label}>Date</Text>
      <TouchableOpacity
        style={GlobalStyles.input}
        onPress={() => setShowDatePicker(true)}
      >
        <Text>{formatDate(dateTime)}</Text>
      </TouchableOpacity>

      <Text style={GlobalStyles.label}>Time</Text>
      <TouchableOpacity
        style={GlobalStyles.input}
        onPress={() => setShowTimePicker(true)}
      >
        <Text>{formatTime(dateTime)}</Text>
      </TouchableOpacity>

      <Text style={GlobalStyles.label}>Description</Text>
      <TextInput
        style={[GlobalStyles.input, { height: 100, textAlignVertical: 'top' }]}
        value={description}
        onChangeText={setDescription}
        placeholder="Enter your notes..."
        multiline
        numberOfLines={4}
      />

      <TouchableOpacity
        style={[GlobalStyles.primaryButton, { marginTop: 24 }]}
        onPress={handleSave}
      >
        <Text style={GlobalStyles.buttonText}>Save</Text>
      </TouchableOpacity>

      {showDatePicker && (
        <DateTimePicker
          value={dateTime}
          mode="date"
          display="default"
          onChange={onDateChange}
        />
      )}

      {showTimePicker && (
        <DateTimePicker
          value={dateTime}
          mode="time"
          display="default"
          onChange={onTimeChange}
        />
      )}
    </ScrollView>
  );
};

export default AddEventScreen;