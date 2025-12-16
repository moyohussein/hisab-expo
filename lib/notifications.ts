import * as Notifications from 'expo-notifications';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Configure notification handler
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

export class NotificationService {
  static async requestPermissions() {
    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;

    if (existingStatus !== 'granted') {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }

    if (finalStatus !== 'granted') {
      throw new Error('Permission not granted');
    }

    return finalStatus;
  }

  static async scheduleGoalReminder(goalTitle: string, hour: number = 9, minute: number = 0) {
    try {
      // Cancel existing reminder for this goal
      await this.cancelGoalReminder(goalTitle);

      const trigger: Notifications.NotificationTriggerInput = {
        type: Notifications.SchedulableTriggerInputTypes.CALENDAR,
        hour,
        minute,
        repeats: true,
      };

      const identifier = await Notifications.scheduleNotificationAsync({
        content: {
          title: 'Hisab - Goal Reminder',
          body: `Don't forget: ${goalTitle}`,
          sound: 'default',
          priority: Notifications.AndroidNotificationPriority.HIGH,
        },
        trigger,
      });

      // Store the identifier
      const stored = await AsyncStorage.getItem('goalReminders') || '{}';
      const reminders = JSON.parse(stored);
      reminders[goalTitle] = identifier;
      await AsyncStorage.setItem('goalReminders', JSON.stringify(reminders));

      return identifier;
    } catch (error) {
      console.error('Failed to schedule goal reminder:', error);
      throw error;
    }
  }

  static async cancelGoalReminder(goalTitle: string) {
    try {
      const stored = await AsyncStorage.getItem('goalReminders') || '{}';
      const reminders = JSON.parse(stored);

      if (reminders[goalTitle]) {
        await Notifications.cancelScheduledNotificationAsync(reminders[goalTitle]);
        delete reminders[goalTitle];
        await AsyncStorage.setItem('goalReminders', JSON.stringify(reminders));
      }
    } catch (error) {
      console.error('Failed to cancel goal reminder:', error);
    }
  }

  static async scheduleFridayReflection() {
    try {
      // Cancel existing Friday reflection
      await this.cancelFridayReflection();

      // Schedule for every Friday at 7 PM
      const trigger: Notifications.NotificationTriggerInput = {
        type: Notifications.SchedulableTriggerInputTypes.CALENDAR,
        weekday: 6, // Friday (0 = Sunday, 6 = Friday)
        hour: 19,
        minute: 0,
        repeats: true,
      };

      const identifier = await Notifications.scheduleNotificationAsync({
        content: {
          title: 'Jumu\'ah Reflection',
          body: 'Take time to reflect on your spiritual journey this week',
          sound: 'default',
          priority: Notifications.AndroidNotificationPriority.HIGH,
        },
        trigger,
      });

      await AsyncStorage.setItem('fridayReflectionId', identifier);
      return identifier;
    } catch (error) {
      console.error('Failed to schedule Friday reflection:', error);
      throw error;
    }
  }

  static async cancelFridayReflection() {
    try {
      const identifier = await AsyncStorage.getItem('fridayReflectionId');
      if (identifier) {
        await Notifications.cancelScheduledNotificationAsync(identifier);
        await AsyncStorage.removeItem('fridayReflectionId');
      }
    } catch (error) {
      console.error('Failed to cancel Friday reflection:', error);
    }
  }

  static async cancelAllNotifications() {
    try {
      await Notifications.cancelAllScheduledNotificationsAsync();
      await AsyncStorage.removeItem('goalReminders');
      await AsyncStorage.removeItem('fridayReflectionId');
    } catch (error) {
      console.error('Failed to cancel all notifications:', error);
    }
  }

  static async getAllScheduledNotifications() {
    return await Notifications.getAllScheduledNotificationsAsync();
  }
}