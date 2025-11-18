import { Calendar, Clock, User } from 'lucide-react';
import { Lesson } from '../lib/mock-data';
import { Badge } from './ui/badge';
import { Button } from './ui/button';

interface LessonCardProps {
  lesson: Lesson;
  viewType?: 'student' | 'tutor';
}

export function LessonCard({ lesson, viewType = 'student' }: LessonCardProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'scheduled':
        return 'bg-accent-100 text-accent-700 border-accent-200';
      case 'completed':
        return 'bg-green-100 text-green-700 border-green-200';
      case 'cancelled':
        return 'bg-red-100 text-red-700 border-red-200';
      case 'pending':
        return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      default:
        return 'bg-neutral-100 text-neutral-700 border-neutral-200';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'scheduled':
        return 'Запланирован';
      case 'completed':
        return 'Завершен';
      case 'cancelled':
        return 'Отменен';
      case 'pending':
        return 'Ожидает подтверждения';
      default:
        return status;
    }
  };

  return (
    <div className="bg-white/90 backdrop-blur-sm rounded-xl p-5 shadow-md border border-primary-100 hover:shadow-lg transition-all">
      <div className="flex items-start justify-between mb-3">
        <div>
          <h4 className="text-neutral-900 mb-1">{lesson.subject}</h4>
          <div className="flex items-center gap-2 text-sm text-neutral-600">
            <User className="w-4 h-4" />
            <span>{viewType === 'student' ? lesson.tutorName : lesson.studentName}</span>
          </div>
        </div>
        <Badge className={getStatusColor(lesson.status)}>
          {getStatusLabel(lesson.status)}
        </Badge>
      </div>

      <div className="space-y-2 mb-4">
        <div className="flex items-center gap-2 text-sm text-neutral-600">
          <Calendar className="w-4 h-4" />
          <span>{new Date(lesson.date).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-neutral-600">
          <Clock className="w-4 h-4" />
          <span>{lesson.time} ({lesson.duration} мин)</span>
        </div>
      </div>

      {lesson.status === 'scheduled' && (
        <div className="flex gap-2">
          <Button size="sm" variant="outline" className="flex-1 border-primary-300 text-primary-600 hover:bg-primary-50">
            Перенести
          </Button>
          <Button size="sm" variant="outline" className="flex-1 border-red-300 text-red-600 hover:bg-red-50">
            Отменить
          </Button>
        </div>
      )}

      {lesson.status === 'pending' && viewType === 'tutor' && (
        <div className="flex gap-2">
          <Button size="sm" className="flex-1 bg-green-500 hover:bg-green-600 text-white">
            Принять
          </Button>
          <Button size="sm" variant="outline" className="flex-1 border-red-300 text-red-600 hover:bg-red-50">
            Отклонить
          </Button>
        </div>
      )}
    </div>
  );
}
