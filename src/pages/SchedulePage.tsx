import { useState } from 'react';
import { Calendar, Clock, Plus } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { lessons } from '../lib/mock-data';

interface TimeSlot {
  id: string;
  date: string;
  time: string;
  status: 'available' | 'booked' | 'blocked';
  studentName?: string;
  subject?: string;
}

export function SchedulePage() {
  // Генерируем расписание на неделю вперед
  const generateSchedule = (): TimeSlot[] => {
    const schedule: TimeSlot[] = [];
    const today = new Date();
    
    for (let day = 0; day < 7; day++) {
      const date = new Date(today);
      date.setDate(today.getDate() + day);
      const dateStr = date.toISOString().split('T')[0];
      
      // Временные слоты с 9:00 до 20:00
      for (let hour = 9; hour <= 20; hour++) {
        const time = `${hour.toString().padStart(2, '0')}:00`;
        
        // Проверяем, есть ли урок в это время
        const lesson = lessons.find(l => 
          l.date === dateStr && 
          l.time === time && 
          l.tutorId === '1' &&
          l.status === 'scheduled'
        );
        
        schedule.push({
          id: `${dateStr}-${time}`,
          date: dateStr,
          time,
          status: lesson ? 'booked' : 'available',
          studentName: lesson?.studentName,
          subject: lesson?.subject,
        });
      }
    }
    
    return schedule;
  };

  const [schedule] = useState<TimeSlot[]>(generateSchedule());
  const [selectedDate, setSelectedDate] = useState<string>(new Date().toISOString().split('T')[0]);

  // Группируем слоты по датам
  const scheduleByDate = schedule.reduce((acc, slot) => {
    if (!acc[slot.date]) {
      acc[slot.date] = [];
    }
    acc[slot.date].push(slot);
    return acc;
  }, {} as Record<string, TimeSlot[]>);

  const dates = Object.keys(scheduleByDate).sort();
  const selectedDateSlots = scheduleByDate[selectedDate] || [];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available':
        return 'bg-green-100 text-green-700 border-green-200 hover:bg-green-200';
      case 'booked':
        return 'bg-primary-100 text-primary-700 border-primary-200';
      case 'blocked':
        return 'bg-neutral-100 text-neutral-500 border-neutral-200';
      default:
        return 'bg-neutral-100 text-neutral-700 border-neutral-200';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'available':
        return 'Свободно';
      case 'booked':
        return 'Занято';
      case 'blocked':
        return 'Заблокировано';
      default:
        return status;
    }
  };

  const bookedCount = selectedDateSlots.filter(s => s.status === 'booked').length;
  const availableCount = selectedDateSlots.filter(s => s.status === 'available').length;

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-neutral-900 mb-2">Мое расписание</h1>
          <p className="text-neutral-600">Управляй своим временем и доступностью</p>
        </div>
        <Button className="bg-gradient-to-r from-primary-500 to-secondary-500 hover:from-primary-600 hover:to-secondary-600 text-white">
          <Plus className="w-4 h-4 mr-2" />
          Заблокировать время
        </Button>
      </div>

      <div className="grid lg:grid-cols-4 gap-6">
        {/* Calendar Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-primary-100 sticky top-6">
            <h3 className="text-neutral-900 mb-4 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-primary-500" />
              Выбери дату
            </h3>
            <div className="space-y-2">
              {dates.map(date => {
                const dateObj = new Date(date);
                const isSelected = date === selectedDate;
                const daySlots = scheduleByDate[date];
                const dayBooked = daySlots.filter(s => s.status === 'booked').length;
                
                return (
                  <button
                    key={date}
                    onClick={() => setSelectedDate(date)}
                    className={`w-full text-left p-4 rounded-xl transition-all border ${
                      isSelected
                        ? 'bg-gradient-to-r from-primary-200 to-secondary-200 border-primary-300 shadow-md'
                        : 'bg-white border-primary-100 hover:bg-primary-50'
                    }`}
                  >
                    <p className="text-sm text-neutral-900 mb-1">
                      {dateObj.toLocaleDateString('ru-RU', { weekday: 'short' })}
                    </p>
                    <p className={`text-lg ${isSelected ? 'text-primary-700' : 'text-neutral-800'}`}>
                      {dateObj.toLocaleDateString('ru-RU', { day: 'numeric', month: 'short' })}
                    </p>
                    {dayBooked > 0 && (
                      <p className="text-xs text-primary-600 mt-1">
                        {dayBooked} {dayBooked === 1 ? 'урок' : 'уроков'}
                      </p>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Schedule Grid */}
        <div className="lg:col-span-3">
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-primary-100 mb-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-neutral-900">
                {new Date(selectedDate).toLocaleDateString('ru-RU', { 
                  weekday: 'long', 
                  day: 'numeric', 
                  month: 'long' 
                })}
              </h3>
              <div className="flex gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-green-400"></div>
                  <span className="text-neutral-600">Свободно: {availableCount}</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-primary-400"></div>
                  <span className="text-neutral-600">Занято: {bookedCount}</span>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-3">
              {selectedDateSlots.map(slot => (
                <button
                  key={slot.id}
                  className={`p-4 rounded-xl border transition-all text-left ${getStatusColor(slot.status)}`}
                  disabled={slot.status === 'blocked'}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <Clock className="w-4 h-4" />
                    <span className="text-sm">{slot.time}</span>
                  </div>
                  {slot.status === 'booked' && slot.studentName ? (
                    <div>
                      <p className="text-xs mb-1">{slot.studentName}</p>
                      <p className="text-xs opacity-80">{slot.subject}</p>
                    </div>
                  ) : (
                    <Badge className={`${getStatusColor(slot.status)} border-0 text-xs`}>
                      {getStatusLabel(slot.status)}
                    </Badge>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Schedule Stats */}
          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-gradient-to-br from-primary-100 to-secondary-100 rounded-xl p-6 border border-primary-200">
              <p className="text-sm text-neutral-700 mb-1">Уроков на этой неделе</p>
              <p className="text-3xl text-primary-600">
                {schedule.filter(s => s.status === 'booked').length}
              </p>
            </div>

            <div className="bg-gradient-to-br from-accent-100 to-primary-100 rounded-xl p-6 border border-accent-200">
              <p className="text-sm text-neutral-700 mb-1">Свободных слотов</p>
              <p className="text-3xl text-accent-600">
                {schedule.filter(s => s.status === 'available').length}
              </p>
            </div>

            <div className="bg-gradient-to-br from-secondary-100 to-accent-100 rounded-xl p-6 border border-secondary-200">
              <p className="text-sm text-neutral-700 mb-1">Загруженность</p>
              <p className="text-3xl text-secondary-600">
                {Math.round((schedule.filter(s => s.status === 'booked').length / schedule.length) * 100)}%
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
