import * as Location from 'expo-location';

export interface PrayerTimes {
  Fajr: string;
  Dhuhr: string;
  Asr: string;
  Maghrib: string;
  Isha: string;
}

export interface PrayerTimesResponse {
  data: {
    timings: PrayerTimes;
    date: {
      readable: string;
      hijri: {
        date: string;
        month: { en: string };
        day: string;
      };
    };
  };
}

export class PrayerTimesService {
  private static readonly API_BASE = 'https://api.aladhan.com/v1';

  static async getCurrentLocation() {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') {
      throw new Error('Location permission not granted');
    }

    const location = await Location.getCurrentPositionAsync({});
    return {
      latitude: location.coords.latitude,
      longitude: location.coords.longitude,
    };
  }

  static async getPrayerTimes(
    latitude?: number,
    longitude?: number,
    date?: Date
  ): Promise<PrayerTimesResponse> {
    let coords = { latitude, longitude };

    if (!coords.latitude || !coords.longitude) {
      coords = await this.getCurrentLocation();
    }

    const dateStr = date ? date.toISOString().split('T')[0] : 'today';
    const url = `${this.API_BASE}/timings/${dateStr}?latitude=${coords.latitude}&longitude=${coords.longitude}&method=2`;

    const response = await fetch(url);
    if (!response.ok) {
      throw new Error('Failed to fetch prayer times');
    }

    return response.json();
  }

  static async getQiblaDirection(latitude: number, longitude: number): Promise<number> {
    const url = `${this.API_BASE}/qibla/${latitude}/${longitude}`;

    const response = await fetch(url);
    if (!response.ok) {
      throw new Error('Failed to fetch Qibla direction');
    }

    const data = await response.json();
    return data.data.direction; // Returns direction in degrees from North
  }

  static formatPrayerTime(time: string): string {
    // Convert 24-hour format to 12-hour format
    const [hours, minutes] = time.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
  }

  static getNextPrayer(prayerTimes: PrayerTimes): { name: string; time: string; remaining: number } {
    const now = new Date();
    const currentTime = now.getHours() * 60 + now.getMinutes();

    const prayers = [
      { name: 'Fajr', time: prayerTimes.Fajr },
      { name: 'Dhuhr', time: prayerTimes.Dhuhr },
      { name: 'Asr', time: prayerTimes.Asr },
      { name: 'Maghrib', time: prayerTimes.Maghrib },
      { name: 'Isha', time: prayerTimes.Isha },
    ];

    // Find next prayer
    for (const prayer of prayers) {
      const [hours, minutes] = prayer.time.split(':');
      const prayerMinutes = parseInt(hours) * 60 + parseInt(minutes);

      if (prayerMinutes > currentTime) {
        const remaining = prayerMinutes - currentTime;
        return {
          name: prayer.name,
          time: this.formatPrayerTime(prayer.time),
          remaining,
        };
      }
    }

    // If no prayer left today, return Fajr for tomorrow
    const [fajrHours, fajrMinutes] = prayerTimes.Fajr.split(':');
    const fajrMinutesTomorrow = (parseInt(fajrHours) + 24) * 60 + parseInt(fajrMinutes);
    const remaining = fajrMinutesTomorrow - currentTime;

    return {
      name: 'Fajr',
      time: this.formatPrayerTime(prayerTimes.Fajr),
      remaining,
    };
  }
}