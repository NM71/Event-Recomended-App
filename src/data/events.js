import AsyncStorage from '@react-native-async-storage/async-storage';

const EVENTS_KEY = '@events';

// Sample initial data
const initialEvents = [
  {
    id: '1',
    title: 'Team Meeting',
    dateTime: '2024-08-25T10:00:00.000Z',
    description: 'Weekly team sync',
    status: 'Done',
  },
  {
    id: '2',
    title: 'Doctor Appointment',
    dateTime: '2024-08-25T09:00:00.000Z',
    description: 'Annual checkup',
    status: 'Pending',
  },
  {
    id: '3',
    title: 'Grocery Shopping',
    dateTime: '2024-08-28T09:00:00.000Z',
    description: 'Buy groceries for the week',
    status: 'Pending',
  },
  {
    id: '4',
    title: 'Yoga Class',
    dateTime: '2024-09-07T07:00:00.000Z', // Fixed date (Aug 38 doesn't exist)
    description: 'Morning yoga session',
    status: 'Pending',
  },
];

export const getEvents = async () => {
  try {
    const eventsJson = await AsyncStorage.getItem(EVENTS_KEY);
    if (eventsJson !== null) {
      return JSON.parse(eventsJson);
    } else {
      // Initialize with sample data if no events exist
      await saveEvents(initialEvents);
      return initialEvents;
    }
  } catch (error) {
    console.error('Error loading events:', error);
    return [];
  }
};

export const saveEvents = async (events) => {
  try {
    await AsyncStorage.setItem(EVENTS_KEY, JSON.stringify(events));
  } catch (error) {
    console.error('Error saving events:', error);
  }
};