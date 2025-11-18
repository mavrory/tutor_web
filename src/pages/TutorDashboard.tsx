import { Calendar, Users, Star, TrendingUp } from 'lucide-react';
import { LessonCard } from '../components/LessonCard';
import { lessons } from '../lib/mock-data';

export function TutorDashboard() {
  const tutorLessons = lessons.filter(l => l.tutorId === '1');
  const upcomingLessons = tutorLessons.filter(l => l.status === 'scheduled').slice(0, 3);
  const pendingRequests = lessons.filter(l => l.status === 'pending' && l.tutorId === '1');

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-neutral-900 mb-2">Добро пожаловать, Анна! 👋</h1>
        <p className="text-neutral-600">Твой кабинет репетитора</p>
      </div>

      {/* Stats Cards */}
      <div className="grid md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white/90 backdrop-blur-sm rounded-xl p-5 border border-primary-100 shadow-md">
          <div className="flex items-center justify-between mb-2">
            <Calendar className="w-8 h-8 text-primary-500" />
            <span className="text-2xl text-neutral-900">{upcomingLessons.length}</span>
          </div>
          <p className="text-sm text-neutral-600">Предстоящих уроков</p>
        </div>

        <div className="bg-white/90 backdrop-blur-sm rounded-xl p-5 border border-accent-100 shadow-md">
          <div className="flex items-center justify-between mb-2">
            <Users className="w-8 h-8 text-accent-500" />
            <span className="text-2xl text-neutral-900">8</span>
          </div>
          <p className="text-sm text-neutral-600">Активных учеников</p>
        </div>

        <div className="bg-white/90 backdrop-blur-sm rounded-xl p-5 border border-secondary-100 shadow-md">
          <div className="flex items-center justify-between mb-2">
            <Star className="w-8 h-8 text-yellow-500" />
            <span className="text-2xl text-neutral-900">4.9</span>
          </div>
          <p className="text-sm text-neutral-600">Средний рейтинг</p>
        </div>

        <div className="bg-white/90 backdrop-blur-sm rounded-xl p-5 border border-primary-100 shadow-md">
          <div className="flex items-center justify-between mb-2">
            <TrendingUp className="w-8 h-8 text-green-500" />
            <span className="text-2xl text-neutral-900">28</span>
          </div>
          <p className="text-sm text-neutral-600">Отзывов</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Upcoming Lessons */}
        <div className="lg:col-span-2">
          <h3 className="text-neutral-900 mb-4">Предстоящие уроки</h3>
          <div className="space-y-4">
            {upcomingLessons.length > 0 ? (
              upcomingLessons.map(lesson => (
                <LessonCard key={lesson.id} lesson={lesson} viewType="tutor" />
              ))
            ) : (
              <div className="bg-white/80 backdrop-blur-sm rounded-xl p-8 text-center border border-primary-100">
                <p className="text-neutral-600">У тебя пока нет запланированных уроков</p>
              </div>
            )}
          </div>

          {/* Pending Requests */}
          {pendingRequests.length > 0 && (
            <div className="mt-8">
              <h3 className="text-neutral-900 mb-4">Новые запросы ({pendingRequests.length})</h3>
              <div className="space-y-4">
                {pendingRequests.map(lesson => (
                  <LessonCard key={lesson.id} lesson={lesson} viewType="tutor" />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Quick Stats & Notifications */}
        <div>
          <h3 className="text-neutral-900 mb-4">Уведомления</h3>
          <div className="space-y-3">
            <div className="bg-primary-50 border border-primary-200 rounded-lg p-4">
              <p className="text-sm text-primary-900 mb-1">Новый запрос</p>
              <p className="text-xs text-primary-700">Мария Кузнецова хочет записаться на урок</p>
            </div>
            <div className="bg-accent-50 border border-accent-200 rounded-lg p-4">
              <p className="text-sm text-accent-900 mb-1">Напоминание</p>
              <p className="text-xs text-accent-700">Урок с Иваном Соколовым завтра в 15:00</p>
            </div>
            <div className="bg-secondary-50 border border-secondary-200 rounded-lg p-4">
              <p className="text-sm text-secondary-900 mb-1">Новый отзыв</p>
              <p className="text-xs text-secondary-700">Иван оставил отзыв о последнем уроке</p>
            </div>
          </div>

          {/* Earnings This Month */}
          <div className="mt-6 bg-gradient-to-br from-primary-100 to-secondary-100 rounded-2xl p-6 border border-primary-200">
            <h4 className="text-neutral-900 mb-2">Доход за месяц</h4>
            <p className="text-3xl text-primary-600 mb-2">42,000 ₽</p>
            <p className="text-xs text-neutral-600">+12% по сравнению с прошлым месяцем</p>
          </div>
        </div>
      </div>
    </div>
  );
}
