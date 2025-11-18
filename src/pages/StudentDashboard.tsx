import { Calendar, Star, BookOpen, TrendingUp } from 'lucide-react';
import { LessonCard } from '../components/LessonCard';
import { TutorCard } from '../components/TutorCard';
import { lessons, tutors } from '../lib/mock-data';

interface StudentDashboardProps {
  onViewTutorDetails: (tutorId: string) => void;
}

export function StudentDashboard({ onViewTutorDetails }: StudentDashboardProps) {
  const upcomingLessons = lessons.filter(l => l.status === 'scheduled').slice(0, 2);
  const recommendedTutors = tutors.slice(3, 6);

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-neutral-900 mb-2">Привет, Иван! 👋</h1>
        <p className="text-neutral-600">Добро пожаловать в твой личный кабинет</p>
      </div>

      {/* Stats Cards */}
      <div className="grid md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white/90 backdrop-blur-sm rounded-xl p-5 border border-primary-100 shadow-md">
          <div className="flex items-center justify-between mb-2">
            <Calendar className="w-8 h-8 text-primary-500" />
            <span className="text-2xl text-neutral-900">3</span>
          </div>
          <p className="text-sm text-neutral-600">Предстоящих урока</p>
        </div>

        <div className="bg-white/90 backdrop-blur-sm rounded-xl p-5 border border-accent-100 shadow-md">
          <div className="flex items-center justify-between mb-2">
            <BookOpen className="w-8 h-8 text-accent-500" />
            <span className="text-2xl text-neutral-900">12</span>
          </div>
          <p className="text-sm text-neutral-600">Завершенных уроков</p>
        </div>

        <div className="bg-white/90 backdrop-blur-sm rounded-xl p-5 border border-secondary-100 shadow-md">
          <div className="flex items-center justify-between mb-2">
            <Star className="w-8 h-8 text-yellow-500" />
            <span className="text-2xl text-neutral-900">4.8</span>
          </div>
          <p className="text-sm text-neutral-600">Средняя оценка</p>
        </div>

        <div className="bg-white/90 backdrop-blur-sm rounded-xl p-5 border border-primary-100 shadow-md">
          <div className="flex items-center justify-between mb-2">
            <TrendingUp className="w-8 h-8 text-green-500" />
            <span className="text-2xl text-neutral-900">+15%</span>
          </div>
          <p className="text-sm text-neutral-600">Прогресс знаний</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Upcoming Lessons */}
        <div className="lg:col-span-2">
          <h3 className="text-neutral-900 mb-4">Предстоящие уроки</h3>
          <div className="space-y-4">
            {upcomingLessons.length > 0 ? (
              upcomingLessons.map(lesson => (
                <LessonCard key={lesson.id} lesson={lesson} viewType="student" />
              ))
            ) : (
              <div className="bg-white/80 backdrop-blur-sm rounded-xl p-8 text-center border border-primary-100">
                <p className="text-neutral-600">У тебя пока нет запланированных уроков</p>
              </div>
            )}
          </div>
        </div>

        {/* Notifications */}
        <div>
          <h3 className="text-neutral-900 mb-4">Уведомления</h3>
          <div className="space-y-3">
            <div className="bg-accent-50 border border-accent-200 rounded-lg p-4">
              <p className="text-sm text-accent-900 mb-1">Новый отзыв</p>
              <p className="text-xs text-accent-700">Анна Смирнова оставила отзыв о твоем прогрессе</p>
            </div>
            <div className="bg-primary-50 border border-primary-200 rounded-lg p-4">
              <p className="text-sm text-primary-900 mb-1">Напоминание</p>
              <p className="text-xs text-primary-700">Урок по математике завтра в 15:00</p>
            </div>
            <div className="bg-secondary-50 border border-secondary-200 rounded-lg p-4">
              <p className="text-sm text-secondary-900 mb-1">Опрос</p>
              <p className="text-xs text-secondary-700">Пожалуйста, оцени последний урок</p>
            </div>
          </div>
        </div>
      </div>

      {/* Recommended Tutors */}
      <div className="mt-8">
        <h3 className="text-neutral-900 mb-4">Рекомендуемые репетиторы</h3>
        <div className="grid md:grid-cols-3 gap-6">
          {recommendedTutors.map(tutor => (
            <TutorCard
              key={tutor.id}
              tutor={tutor}
              onViewDetails={onViewTutorDetails}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
