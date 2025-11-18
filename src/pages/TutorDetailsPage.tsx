import { Star, Clock, DollarSign, Calendar, ArrowLeft } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { ReviewCard } from '../components/ReviewCard';
import { tutors, reviews } from '../lib/mock-data';
import { EmptyState } from '../components/EmptyState';

interface TutorDetailsPageProps {
  tutorId: string;
  onNavigate: (page: string) => void;
}

export function TutorDetailsPage({ tutorId, onNavigate }: TutorDetailsPageProps) {
  const tutor = tutors.find(t => t.id === tutorId);
  const tutorReviews = reviews.filter(r => r.tutorId === tutorId);

  if (!tutor) {
    return (
      <div>
        <EmptyState
          title="Репетитор не найден"
          description="Такого репетитора не существует"
          animalType="raccoon"
        />
        <div className="text-center">
          <Button onClick={() => onNavigate('catalog')} variant="outline">
            Вернуться к каталогу
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <Button
        onClick={() => onNavigate('catalog')}
        variant="ghost"
        className="mb-6"
      >
        <ArrowLeft className="w-4 h-4 mr-2" /> Назад к каталогу
      </Button>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main Info */}
        <div className="lg:col-span-2">
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-primary-100 mb-6">
            <div className="flex items-start gap-6 mb-6">
              <img
                src={tutor.avatar}
                alt={tutor.name}
                className="w-32 h-32 rounded-full object-cover border-4 border-primary-200"
              />
              <div className="flex-1">
                <h2 className="text-neutral-900 mb-2">{tutor.name}</h2>
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex items-center gap-1">
                    <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    <span className="text-lg text-neutral-900">{tutor.ratingAvg}</span>
                  </div>
                  <span className="text-neutral-500">({tutor.reviewCount} отзывов)</span>
                </div>
                <div className="flex flex-wrap gap-2 mb-4">
                  {tutor.subjects.map((subject, index) => (
                    <Badge key={index} className="bg-secondary-100 text-secondary-700 border-secondary-200">
                      {subject}
                    </Badge>
                  ))}
                </div>
                <div className="flex items-center gap-6 text-neutral-600">
                  <div className="flex items-center gap-2">
                    <Clock className="w-5 h-5" />
                    <span>{tutor.experience} лет опыта</span>
                  </div>
                  <div className="flex items-center gap-2 text-primary-600">
                    <DollarSign className="w-5 h-5" />
                    <span className="text-lg">{tutor.pricePerHour} ₽/час</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-primary-100 pt-6">
              <h4 className="text-neutral-900 mb-3">О репетиторе</h4>
              <p className="text-neutral-700">{tutor.bio}</p>
            </div>
          </div>

          {/* Reviews */}
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-primary-100">
            <h3 className="text-neutral-900 mb-6">Отзывы учеников</h3>
            {tutorReviews.length > 0 ? (
              <div className="space-y-4">
                {tutorReviews.map(review => (
                  <ReviewCard key={review.id} review={review} />
                ))}
              </div>
            ) : (
              <EmptyState
                title="Отзывов пока нет"
                description="Будь первым, кто оставит отзыв об этом репетиторе"
                animalType="cat"
              />
            )}
          </div>
        </div>

        {/* Sidebar */}
        <div>
          <div className="bg-gradient-to-br from-primary-100 to-secondary-100 rounded-2xl p-6 shadow-lg border border-primary-200 sticky top-6">
            <h4 className="text-neutral-900 mb-4">Забронировать урок</h4>
            <div className="space-y-4 mb-6">
              <div className="bg-white/80 rounded-lg p-4">
                <label className="block text-sm text-neutral-700 mb-2">Дата урока</label>
                <div className="flex items-center gap-2 text-neutral-600">
                  <Calendar className="w-4 h-4" />
                  <span className="text-sm">Выберите удобное время</span>
                </div>
              </div>
              
              <div className="bg-white/80 rounded-lg p-4">
                <p className="text-sm text-neutral-700 mb-1">Стоимость урока</p>
                <p className="text-2xl text-primary-600">{tutor.pricePerHour} ₽</p>
                <p className="text-xs text-neutral-500">за 60 минут</p>
              </div>
            </div>

            <Button className="w-full bg-gradient-to-r from-primary-500 to-secondary-500 hover:from-primary-600 hover:to-secondary-600 text-white mb-3">
              Запросить урок
            </Button>
            <Button variant="outline" className="w-full border-primary-300 text-primary-600 hover:bg-primary-50">
              Написать сообщение
            </Button>

            <div className="mt-6 pt-6 border-t border-primary-200">
              <p className="text-xs text-neutral-600 text-center">
                💡 Первое занятие можно провести бесплатно для знакомства
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
