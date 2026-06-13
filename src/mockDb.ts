// LocalStorage-based Mock Data Provider that matches Supabase's signature or implements local browser storage.
// This allows the entire app to run completely offline/front-end-only while keeping changes saved in client side LocalStorage.

export interface Specialty {
  id: string;
  name: string;
  description: string;
  availableDays: number[];
  availableTimes: string[];
  maxPerSlot: number;
}

export interface Booking {
  id: string;
  bookingNumber: string;
  fullName: string;
  phone: string;
  age: number;
  gender: string;
  specialty: string;
  date: string;
  time: string;
  notes: string;
  status: string;
  created_at: string;
}

const DEFAULT_SPECIALTIES: Specialty[] = [
  {
    id: 'spec-1',
    name: 'الطب العام',
    description: 'رعاية صحية شاملة ومتابعة دورية لجميع أفراد الأسرة.',
    availableDays: [0, 1, 2, 3, 4], // Sun to Thu
    availableTimes: ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '12:00', '12:30', '13:00', '13:30'],
    maxPerSlot: 2
  },
  {
    id: 'spec-2',
    name: 'طب الأطفال',
    description: 'متابعة نمو الأطفال، الفحوصات الدورية، واللقاحات الأساسية.',
    availableDays: [0, 2, 4], // Sun, Tue, Thu
    availableTimes: ['09:00', '10:00', '11:00', '12:00', '13:00'],
    maxPerSlot: 2
  },
  {
    id: 'spec-3',
    name: 'النسائية',
    description: 'رعاية الحمل، المتابعة الدورية، وصحة المرأة والصحة الإنجابية.',
    availableDays: [1, 3], // Mon, Wed
    availableTimes: ['09:00', '10:00', '11:00', '12:00', '13:00'],
    maxPerSlot: 1
  },
  {
    id: 'spec-4',
    name: 'الداخلية',
    description: 'تشخيص وعلاج الأمراض المزمنة والاضطرابات المعقدة للبالغين.',
    availableDays: [0, 1, 2, 3, 4],
    availableTimes: ['09:30', '10:30', '11:30', '12:30', '13:30'],
    maxPerSlot: 2
  },
  {
    id: 'spec-5',
    name: 'طب الأسنان',
    description: 'علاج الأسنان، التنظيف، الحشوات، والفحوصات الدورية لجميع الأعمار.',
    availableDays: [0, 2, 3], // Sun, Tue, Wed
    availableTimes: ['09:00', '10:00', '11:00', '12:00', '13:00'],
    maxPerSlot: 1
  }
];

const DEFAULT_BOOKINGS: Booking[] = [
  {
    id: 'book-1',
    bookingNumber: 'MB-2026-8349',
    fullName: 'أحمد المحمد',
    phone: '0933554422',
    age: 45,
    gender: 'male',
    specialty: 'الطب العام',
    date: new Date().toISOString().split('T')[0],
    time: '10:00',
    notes: 'أعاني من صداع مستمر منذ يومين',
    status: 'جديد',
    created_at: new Date(Date.now() - 3600000).toISOString()
  },
  {
    id: 'book-2',
    bookingNumber: 'MB-2026-1249',
    fullName: 'فاطمة العلي',
    phone: '0988776655',
    age: 6,
    gender: 'female',
    specialty: 'طب الأطفال',
    date: new Date().toISOString().split('T')[0],
    time: '11:00',
    notes: 'مراجعة دورية ولقاح',
    status: 'حضر',
    created_at: new Date(Date.now() - 7200000).toISOString()
  },
  {
    id: 'book-3',
    bookingNumber: 'MB-2026-9901',
    fullName: 'يحيى الرضا',
    phone: '0955443322',
    age: 68,
    gender: 'male',
    specialty: 'الداخلية',
    date: new Date().toISOString().split('T')[0],
    time: '12:30',
    notes: 'متابعة الضغط والسكري ولدي طنين في الأذن',
    status: 'لم يحضر',
    created_at: new Date(Date.now() - 14400000).toISOString()
  },
  {
    id: 'book-4',
    bookingNumber: 'MB-2026-5512',
    fullName: 'زينب الحسين',
    phone: '0944112233',
    age: 32,
    gender: 'female',
    specialty: 'النسائية',
    date: new Date().toISOString().split('T')[0],
    time: '09:00',
    notes: 'متابعة السونار الشهري للحمل',
    status: 'جديد',
    created_at: new Date(Date.now() - 18000000).toISOString()
  }
];

// Ensure cache exists in localStorage
export function initializeMockStorage() {
  if (!localStorage.getItem('mock_specialties')) {
    localStorage.setItem('mock_specialties', JSON.stringify(DEFAULT_SPECIALTIES));
  }
  if (!localStorage.getItem('mock_bookings')) {
    localStorage.setItem('mock_bookings', JSON.stringify(DEFAULT_BOOKINGS));
  }
}

// Client Helper functions mimicking database operations on LocalStorage
export const mockDb = {
  specialties: {
    getAll: async (): Promise<Specialty[]> => {
      initializeMockStorage();
      const val = localStorage.getItem('mock_specialties');
      return val ? JSON.parse(val) : [];
    },
    insert: async (spec: Omit<Specialty, 'id'>): Promise<Specialty> => {
      initializeMockStorage();
      const specs = await mockDb.specialties.getAll();
      const newSpec: Specialty = {
        ...spec,
        id: `spec-${Date.now()}`
      };
      specs.push(newSpec);
      localStorage.setItem('mock_specialties', JSON.stringify(specs));
      triggerRealtimeUpdate();
      return newSpec;
    },
    update: async (id: string, updatedFields: Partial<Specialty>): Promise<Specialty> => {
      initializeMockStorage();
      const specs = await mockDb.specialties.getAll();
      const index = specs.findIndex(s => s.id === id);
      if (index === -1) throw new Error('Specialty not found');
      specs[index] = { ...specs[index], ...updatedFields };
      localStorage.setItem('mock_specialties', JSON.stringify(specs));
      triggerRealtimeUpdate();
      return specs[index];
    },
    delete: async (id: string): Promise<boolean> => {
      initializeMockStorage();
      const specs = await mockDb.specialties.getAll();
      const filtered = specs.filter(s => s.id !== id);
      localStorage.setItem('mock_specialties', JSON.stringify(filtered));
      triggerRealtimeUpdate();
      return true;
    }
  },
  bookings: {
    getAll: async (): Promise<Booking[]> => {
      initializeMockStorage();
      const val = localStorage.getItem('mock_bookings');
      return val ? JSON.parse(val) : [];
    },
    insert: async (booking: Omit<Booking, 'id' | 'created_at'>): Promise<Booking> => {
      initializeMockStorage();
      const books = await mockDb.bookings.getAll();
      const newBooking: Booking = {
        ...booking,
        id: `book-${Date.now()}`,
        created_at: new Date().toISOString()
      };
      books.push(newBooking);
      localStorage.setItem('mock_bookings', JSON.stringify(books));
      triggerRealtimeUpdate();
      return newBooking;
    },
    update: async (id: string, updatedFields: Partial<Booking>): Promise<Booking[]> => {
      initializeMockStorage();
      const books = await mockDb.bookings.getAll();
      const index = books.findIndex(b => b.id === id);
      if (index === -1) throw new Error('Booking not found');
      books[index] = { ...books[index], ...updatedFields };
      localStorage.setItem('mock_bookings', JSON.stringify(books));
      triggerRealtimeUpdate();
      return [books[index]];
    },
    delete: async (id: string): Promise<boolean> => {
      initializeMockStorage();
      const books = await mockDb.bookings.getAll();
      const filtered = books.filter(b => b.id !== id);
      localStorage.setItem('mock_bookings', JSON.stringify(filtered));
      triggerRealtimeUpdate();
      return true;
    }
  }
};

// Simple event target to simulate Supabase Realtime Channels
const realtimeListeners: (() => void)[] = [];

export function subscribeToRealtime(callback: () => void) {
  realtimeListeners.push(callback);
  return () => {
    const idx = realtimeListeners.indexOf(callback);
    if (idx !== -1) realtimeListeners.splice(idx, 1);
  };
}

function triggerRealtimeUpdate() {
  setTimeout(() => {
    realtimeListeners.forEach(listener => {
      try {
        listener();
      } catch (e) {
        console.error("Error in realtime mock simulation listener:", e);
      }
    });
  }, 100);
}
