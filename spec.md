# Hisab - Islamic Habit Tracker
## Product Specification Document v1.0

> *"As for those who are given their record in their right hand, they will have an easy reckoning (hisab yaseer), and will return to their people joyfully."*
> — Surah Al-Inshiqaq (84:7-9)

---

## 1. Vision & Purpose

### 1.1 The Concept of Hisab

**Hisab (الحساب)** is the Islamic concept of accountability before Allah on the Day of Judgment. Every soul will receive their "Book of Deeds" - those who receive it in their **right hand** are the successful believers destined for Paradise, while those who receive it in their left hand or behind their back face a difficult reckoning.

The Prophet ﷺ explained that **"hisab yaseer"** (easy reckoning) means one's deeds are presented and errors are overlooked through Allah's mercy - not an interrogation, but a merciful review.

### 1.2 App Vision

**Hisab** helps Muslims build consistent Islamic habits by:
- Tracking daily spiritual practices as their personal "Book of Deeds"
- Building consistency through gradual goal unlocking
- Preparing for Ramadan through structured challenges
- Providing spiritual reflection alongside progress tracking

### 1.3 Core Philosophy

> "The most beloved deeds to Allah are those done consistently, even if small."
> — Prophet Muhammad ﷺ (Bukhari & Muslim)

- **Start small**: Maximum 2 goals for new users
- **Build consistency**: Unlock more goals through proven commitment
- **Focus on what matters**: Prayer (Salah) is central - it's the first thing asked about on Yawm al-Qiyamah
- **Grace over perfection**: 5/7 days = consistency (Option B model)

---

## 2. Target Users

### 2.1 Primary Persona: "Seeking Steadiness"

**Profile:**
- Muslim adults (18-45) seeking to improve their deen
- Struggle with consistency in ibadah (worship)
- Tech-savvy, use smartphones daily
- Want structured approach without overwhelming complexity

**Pain Points:**
- Start too many goals, abandon all
- No accountability system
- Generic habit apps lack Islamic context
- Feel disconnected during non-Ramadan months

**Goals:**
- Pray all 5 prayers on time consistently
- Build morning/evening adhkar habit
- Prepare spiritually for Ramadan
- Track progress in a meaningful way

### 2.2 Secondary Persona: "Ramadan Reviver"

**Profile:**
- Muslims who are spiritually active during Ramadan but struggle to maintain afterwards
- Want to prepare early for upcoming Ramadan
- Seek gradual buildup rather than sudden intensity

---

## 3. User Journey & Experience

### 3.1 Onboarding Flow

```
┌─────────────────────────────────────┐
│         WELCOME TO HISAB            │
│                                     │
│   "Prepare your Book of Deeds"      │
│                                     │
│         [Bismillah, Begin]          │
└─────────────────────────────────────┘
                  │
                  ▼
┌─────────────────────────────────────┐
│      THE CONCEPT OF HISAB           │
│                                     │
│  Brief explanation with Quran       │
│  reference (84:7-9)                 │
│                                     │
│  "Those who receive their book      │
│   in their right hand will have     │
│   an easy reckoning..."             │
│                                     │
│            [Continue]               │
└─────────────────────────────────────┘
                  │
                  ▼
┌─────────────────────────────────────┐
│      START WITH FOCUS               │
│                                     │
│  "The Prophet ﷺ said: The most      │
│   beloved deeds to Allah are        │
│   those done consistently,          │
│   even if small."                   │
│                                     │
│  You can choose UP TO 2 goals       │
│  to start. Build consistency        │
│  to unlock more.                    │
│                                     │
│            [Choose Goals]           │
└─────────────────────────────────────┘
                  │
                  ▼
┌─────────────────────────────────────┐
│      SELECT YOUR GOALS (Max 2)      │
│                                     │
│  ☐ Pray Fajr on time                │
│  ☐ Pray all 5 daily prayers         │
│  ☐ Morning Adhkar                   │
│  ☐ Evening Adhkar                   │
│  ☐ Read Quran daily                 │
│  ☐ Pray Tahajjud                    │
│  ☐ Fast Mondays & Thursdays         │
│  ☐ Give daily Sadaqah               │
│  + Create custom goal               │
│                                     │
│        [Start My Journey]           │
└─────────────────────────────────────┘
                  │
                  ▼
┌─────────────────────────────────────┐
│      RAMADAN PREPARATION            │
│                                     │
│  Ramadan 2026 is ~60 days away!     │
│                                     │
│  Would you like to join the         │
│  Ramadan Preparation Challenge?     │
│                                     │
│  [Join Challenge]  [Maybe Later]    │
└─────────────────────────────────────┘
```

### 3.2 Daily Experience

#### 3.2.1 Home Screen - "My Book of Deeds"

```
┌─────────────────────────────────────┐
│  ☪ HISAB            Thu, 27 Nov     │
├─────────────────────────────────────┤
│                                     │
│         TODAY'S DEEDS               │
│                                     │
│  ┌─────────────────────────────┐    │
│  │ ☐ Pray Fajr on time         │    │
│  │    ○ ○ ○ ○ ○ ○ ○  (streak)  │    │
│  └─────────────────────────────┘    │
│                                     │
│  ┌─────────────────────────────┐    │
│  │ ☐ Morning Adhkar            │    │
│  │    ● ● ● ○ ○ ○ ○  (3 days)  │    │
│  └─────────────────────────────┘    │
│                                     │
│  ─────────────────────────────────  │
│                                     │
│  THIS WEEK: 4/7 days consistent     │
│  [████████░░░░] 57%                 │
│                                     │
│  ─────────────────────────────────  │
│                                     │
│  🔒 Complete 1 week (5/7 days)      │
│     to unlock more goals            │
│                                     │
└─────────────────────────────────────┘
```

#### 3.2.2 Checking Off a Deed

When user taps to complete a goal:

```
┌─────────────────────────────────────┐
│                                     │
│         ✓ ALHAMDULILLAH!            │
│                                     │
│     Fajr prayer completed           │
│                                     │
│     🔥 3 day streak!                │
│                                     │
│  "Whoever prays Fajr is under       │
│   the protection of Allah"          │
│         — Muslim                    │
│                                     │
│            [Done]                   │
│                                     │
└─────────────────────────────────────┘
```

#### 3.2.3 Color Grading System (Consistency Visualization)

| Consistency Level | Color | Visual |
|-------------------|-------|--------|
| 0-2 days/week | Light Gray | ░░░░░ |
| 3-4 days/week | Light Green | ▒▒▒▒▒ |
| 5-6 days/week | Regular Green | ▓▓▓▓▓ |
| 7 days/week | Deep Green/Gold | █████ |

Weekly calendar view shows intensity through color:
```
┌─────────────────────────────────────┐
│           FAJR - THIS MONTH         │
│                                     │
│     Mon Tue Wed Thu Fri Sat Sun     │
│ W1   █   █   ▓   █   █   ▓   █      │
│ W2   ▓   █   █   ░   █   █   █      │
│ W3   █   █   █   █   ▓   █   █      │
│ W4   ▓   ▓   ·   ·   ·   ·   ·      │
│                                     │
│     Legend: █ Done ▓ Late ░ Missed  │
└─────────────────────────────────────┘
```

### 3.3 Goal Unlocking Journey

#### 3.3.1 Unlock Criteria

| Current Goals | Requirement to Unlock +1 | Max After Unlock |
|---------------|--------------------------|------------------|
| 2 (starter) | 5/7 days consistency for 1 week | 3 |
| 3 | 5/7 days consistency for 2 weeks | 4 |
| 4 | 5/7 days consistency for 2 weeks | 5 |
| 5+ | 5/7 days consistency for 3 weeks | 6 (max) |

#### 3.3.2 Unlock Celebration

```
┌─────────────────────────────────────┐
│                                     │
│      ⭐ MASHALLAH! ⭐                │
│                                     │
│   You've maintained consistency     │
│   for 7 days straight!              │
│                                     │
│   "Whoever treads a path seeking    │
│    knowledge, Allah will make       │
│    easy for him the path to         │
│    Paradise." — Muslim              │
│                                     │
│   🔓 You can now add 1 more goal!   │
│                                     │
│   [Add New Goal]  [Keep Current]    │
│                                     │
└─────────────────────────────────────┘
```

### 3.4 Ramadan Preparation Challenge

#### 3.4.1 Challenge Overview

The Ramadan Preparation Challenge helps users build spiritual momentum before Ramadan arrives.

**Start:** Immediately upon joining (anytime before Ramadan)
**Duration:** Until Ramadan begins (dynamic based on join date)

#### 3.4.2 Challenge Structure

```
┌─────────────────────────────────────┐
│     RAMADAN PREPARATION 2026        │
│                                     │
│     ⏱ 58 days until Ramadan         │
├─────────────────────────────────────┤
│                                     │
│  PHASE 1: Foundation (Days 1-14)    │
│  ├─ Focus: Prayer consistency       │
│  └─ Goal: Pray 5 daily on time      │
│                                     │
│  PHASE 2: Building (Days 15-35)     │
│  ├─ Focus: Add Quran & Adhkar       │
│  └─ Goal: Daily Quran + Adhkar      │
│                                     │
│  PHASE 3: Intensity (Days 36-58)    │
│  ├─ Focus: Night prayers + Fasting  │
│  └─ Goal: Qiyam + Monday/Thu fasts  │
│                                     │
│  ─────────────────────────────────  │
│                                     │
│  YOUR PROGRESS                      │
│  [████████░░░░░░░░░░░░] 24%         │
│  Day 14 of 58                       │
│                                     │
│         [View Today's Tasks]        │
│                                     │
└─────────────────────────────────────┘
```

#### 3.4.3 Daily Challenge View

```
┌─────────────────────────────────────┐
│  RAMADAN PREP - DAY 14              │
│  Phase 1: Foundation                │
├─────────────────────────────────────┤
│                                     │
│  TODAY'S CHALLENGE TASKS:           │
│                                     │
│  ☑ Pray Fajr on time                │
│  ☑ Pray Dhuhr on time               │
│  ☐ Pray Asr on time                 │
│  ☐ Pray Maghrib on time             │
│  ☐ Pray Isha on time                │
│                                     │
│  ─────────────────────────────────  │
│                                     │
│  💡 TIP OF THE DAY                  │
│  "Set an alarm 10 min before        │
│   each prayer to prepare"           │
│                                     │
│  ─────────────────────────────────  │
│                                     │
│  📖 DAILY REFLECTION                │
│  "The prayer is the pillar of       │
│   the religion" — Tirmidhi          │
│                                     │
└─────────────────────────────────────┘
```

### 3.5 Weekly Review (Spiritual Reflection)

Every Friday (Jumu'ah), users receive a reflection prompt:

```
┌─────────────────────────────────────┐
│      JUMU'AH REFLECTION             │
│      Week of Nov 24-30              │
├─────────────────────────────────────┤
│                                     │
│  YOUR WEEK IN DEEDS                 │
│                                     │
│  Fajr on time     ████████░░ 5/7    │
│  Morning Adhkar   ██████░░░░ 4/7    │
│                                     │
│  Overall: 64% consistency           │
│  Streak: 🔥 4 days                  │
│                                     │
│  ─────────────────────────────────  │
│                                     │
│  📝 WEEKLY MUHASABA                 │
│                                     │
│  What helped you this week?         │
│  ┌─────────────────────────────┐    │
│  │                             │    │
│  └─────────────────────────────┘    │
│                                     │
│  What was your biggest challenge?   │
│  ┌─────────────────────────────┐    │
│  │                             │    │
│  └─────────────────────────────┘    │
│                                     │
│  [Save Reflection]  [Skip]          │
│                                     │
└─────────────────────────────────────┘
```

---

## 4. Predefined Goals Library

### 4.1 Prayer Goals (Salah)
| Goal | Description | Difficulty |
|------|-------------|------------|
| Pray Fajr on time | Mark when prayed before sunrise | Beginner |
| Pray all 5 daily prayers | Track each of the 5 fardh prayers | Beginner |
| Pray in the masjid | At least 1 prayer in congregation | Intermediate |
| Pray Tahajjud | Night prayer before Fajr | Advanced |
| Pray Duha | Morning optional prayer | Intermediate |

### 4.2 Dhikr & Adhkar Goals
| Goal | Description | Difficulty |
|------|-------------|------------|
| Morning Adhkar | After Fajr remembrances | Beginner |
| Evening Adhkar | Before Maghrib remembrances | Beginner |
| Post-prayer Adhkar | After each fardh prayer | Intermediate |
| 100 Istighfar daily | Seeking forgiveness | Beginner |
| 100 Salawat daily | Blessings on Prophet ﷺ | Beginner |

### 4.3 Quran Goals
| Goal | Description | Difficulty |
|------|-------------|------------|
| Read Quran daily | Any amount | Beginner |
| Read 1 page daily | One page minimum | Beginner |
| Read 1 juz weekly | Complete juz per week | Intermediate |
| Memorize 1 ayah daily | New memorization | Advanced |
| Review memorization | Revision of hifdh | Intermediate |

### 4.4 Fasting Goals
| Goal | Description | Difficulty |
|------|-------------|------------|
| Fast Monday & Thursday | Sunnah fasts | Intermediate |
| Fast 3 white days | 13th, 14th, 15th of lunar month | Intermediate |
| Fast Day of Arafah | 9th Dhul Hijjah | Event |
| Fast Day of Ashura | 10th Muharram | Event |

### 4.5 Charity & Character
| Goal | Description | Difficulty |
|------|-------------|------------|
| Give daily Sadaqah | Any amount | Beginner |
| No backbiting today | Guard the tongue | Intermediate |
| One good deed | Intentional kindness | Beginner |
| Visit/call family | Silat ar-Rahm | Beginner |

---

## 5. Feature Specifications

### 5.1 MVP Features (v1.0)

#### Core Functionality
- [ ] User onboarding with Islamic context
- [ ] Goal selection (max 2 initially)
- [ ] Daily goal tracking (check/uncheck)
- [ ] Streak tracking per goal
- [ ] Weekly consistency calculation (5/7 model)
- [ ] Goal unlock system based on consistency
- [ ] Color-graded consistency visualization

#### Ramadan Challenge
- [ ] Join Ramadan Preparation Challenge
- [ ] Phase-based progression (Foundation → Building → Intensity)
- [ ] Daily challenge tasks
- [ ] Days-until-Ramadan countdown
- [ ] Daily tips and reflections

#### Reflection & Motivation
- [ ] Completion celebrations with hadith/ayah
- [ ] Weekly Jumu'ah reflection prompt
- [ ] Progress statistics view

#### Data & Storage
- [ ] Local-first storage (SQLite/AsyncStorage)
- [ ] Basic cloud sync for backup

### 5.2 Post-MVP Features (v1.x)

#### Phase 2
- [ ] Prayer time integration (location-based)
- [ ] Push notifications for goals
- [ ] Qibla direction finder
- [ ] Adhkar reader with audio

#### Phase 3
- [ ] Accountability partner feature
- [ ] Family/household tracking
- [ ] Community challenges
- [ ] Premium Islamic content

---

## 6. Technical Architecture

### 6.1 Tech Stack

| Layer | Technology | Rationale |
|-------|------------|-----------|
| Framework | Expo (React Native) | Cross-platform, fast deployment |
| Build/Deploy | Expo EAS | App store in 3 days goal |
| State Management | Zustand | Lightweight, TypeScript-first |
| Local Storage | Expo SQLite | Reliable, local-first |
| Cloud Sync | Supabase | Auth + Realtime + PostgreSQL |
| Styling | NativeWind (Tailwind) | Rapid UI development |

### 6.2 Data Model (Core)

```typescript
// User
interface User {
  id: string;
  createdAt: Date;
  currentGoalSlots: number; // starts at 2
  maxGoalSlots: number; // increases with consistency
}

// Goal
interface Goal {
  id: string;
  userId: string;
  type: 'predefined' | 'custom';
  predefinedId?: string;
  title: string;
  description?: string;
  createdAt: Date;
  isActive: boolean;
}

// Daily Log
interface DailyLog {
  id: string;
  goalId: string;
  date: string; // YYYY-MM-DD
  completed: boolean;
  completedAt?: Date;
  notes?: string;
}

// Weekly Stats (calculated)
interface WeeklyStats {
  goalId: string;
  weekStart: string;
  daysCompleted: number;
  isConsistent: boolean; // 5/7 or more
}

// Ramadan Challenge
interface RamadanChallenge {
  userId: string;
  joinedAt: Date;
  currentPhase: 1 | 2 | 3;
  currentDay: number;
  ramadanStartDate: Date;
}
```

### 6.3 App Structure

```
hisab-app/
├── app/                    # Expo Router pages
│   ├── (tabs)/
│   │   ├── index.tsx       # Home - Today's Deeds
│   │   ├── progress.tsx    # Statistics & History
│   │   ├── ramadan.tsx     # Ramadan Challenge
│   │   └── settings.tsx    # Settings
│   ├── onboarding/
│   │   ├── welcome.tsx
│   │   ├── concept.tsx
│   │   └── goals.tsx
│   └── _layout.tsx
├── components/
│   ├── GoalCard.tsx
│   ├── StreakIndicator.tsx
│   ├── ConsistencyBar.tsx
│   └── CelebrationModal.tsx
├── stores/
│   ├── userStore.ts
│   ├── goalsStore.ts
│   └── ramadanStore.ts
├── lib/
│   ├── database.ts
│   ├── sync.ts
│   └── notifications.ts
├── constants/
│   ├── predefinedGoals.ts
│   ├── islamicContent.ts
│   └── colors.ts
└── types/
    └── index.ts
```

---

## 7. Freemium Model

### 7.1 Free Tier
- 2 initial goal slots
- Unlock up to 4 goals through consistency
- Basic Ramadan Challenge
- Local storage only
- Core tracking features

### 7.2 Premium Tier ($X.99/month or $XX.99/year)
- Unlock up to 8 goals immediately
- Cloud sync across devices
- Advanced statistics & insights
- Ad-free experience
- Priority support
- Exclusive Islamic content (adhkar audio, etc.)

### 7.3 Potential One-Time Purchases
- "Unlock All Goals" - $X.99
- "Lifetime Premium" - $XX.99

---

## 8. Success Metrics

### 8.1 Engagement Metrics
- Daily Active Users (DAU)
- Weekly Active Users (WAU)
- Goal completion rate
- Average streak length
- Weekly consistency rate

### 8.2 Retention Metrics
- Day 1, Day 7, Day 30 retention
- Ramadan Challenge completion rate
- Goal unlock progression

### 8.3 Business Metrics
- Free to Premium conversion rate
- Monthly Recurring Revenue (MRR)
- App Store ratings

---

## 9. Timeline & Milestones

### Phase 0: Foundation (Days 1-3)
- [ ] Expo project setup with EAS configuration
- [ ] Core navigation and screens
- [ ] Local storage implementation
- [ ] Basic goal tracking functionality
- [ ] Submit to App Store / Play Store

### Phase 1: Polish (Days 4-7)
- [ ] Onboarding flow
- [ ] Goal unlock system
- [ ] Ramadan Challenge basics
- [ ] Celebration modals
- [ ] Bug fixes from store review

### Phase 2: Enhancement (Week 2+)
- [ ] Cloud sync (Supabase)
- [ ] Weekly reflections
- [ ] Push notifications
- [ ] Premium features

---

## 10. Open Questions

1. **Lunar Calendar Integration**: Should we show Islamic dates (Hijri calendar)?
2. **Language Support**: Arabic interface option for v1?
3. **Offline-First Priority**: How robust should offline mode be?
4. **Islamic Content Source**: Where to source hadith/ayat for celebrations?
5. **Beta Testing**: Soft launch strategy before full release?

---

## Appendix A: Islamic References

### Key Hadith for App

1. **On Consistency**
   > "The most beloved deeds to Allah are those done consistently, even if small." — Bukhari & Muslim

2. **On Prayer**
   > "The first thing the people will be accountable for on the Day of Judgment is prayer." — Abu Dawud

3. **On Fajr**
   > "Whoever prays Fajr is under the protection of Allah." — Muslim

4. **On Self-Accountability**
   > "Take account of yourselves before you are taken to account." — Umar ibn Al-Khattab (RA)

### Key Quranic Verses

1. **Surah Al-Inshiqaq 84:7-9** - Easy reckoning for believers
2. **Surah Al-Haqqah 69:19-23** - Joy of receiving book in right hand
3. **Surah Al-Isra 17:14** - "Read your record..."

---

*Document Version: 1.0*
*Last Updated: November 27, 2025*
*Author: Claude (PM) & Team Lead*
