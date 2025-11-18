import { Check, X, Clock, User, Calendar } from 'lucide-react';
import { useState } from 'react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { EmptyState } from '../components/EmptyState';

interface LessonRequest {
  id: string;
  studentId: string;
  studentName: string;
  studentAvatar: string;
  subject: string;
  preferredDate: string;
  preferredTime: string;
  duration: number;
  message: string;
  requestedAt: string;
  status: 'pending' | 'accepted' | 'declined';
}

const mockRequests: LessonRequest[] = [
  {
    id: '1',
    studentId: 's4',
    studentName: 'Мария Кузнецова',
    studentAvatar: 'https://images.unsplash.com/photo-1683418925797-4c489d50baf2?w=100',
    subject: 'Информатика',
    preferredDate: '2025-11-18',
    preferredTime: '14:00',
    duration: 90,
    message: 'Здравствуйте! Хотела бы начать изучать Python с нуля. Подходит ли вам указанное время?',
    requestedAt: '2025-11-15 10:30',
    status: 'pending',
  },
  {
    id: '2',
    studentId: 's5',
    studentName: 'Петр Васильев',
    studentAvatar: 'https://images.unsplash.com/photo-1599951420058-5ec049a03e20?w=100',
    subject: 'Математика',
    preferredDate: '2025-11-19',
    preferredTime: '16:00',
    duration: 60,
    message: 'Нужна помощь с подготовкой к ЕГЭ по математике профильного уровня.',
    requestedAt: '2025-11-15 09:15',
    status: 'pending',
  },
  {
    id: '3',
    studentId: 's6',
    studentName: 'Анна Лебедева',
    studentAvatar: 'https://images.unsplash.com/photo-1643899348858-43ac198cdf18?w=100',
    subject: 'Физика',
    preferredDate: '2025-11-20',
    preferredTime: '15:30',
    duration: 60,
    message: 'Добрый день! Интересует углубленное изучение механики.',
    requestedAt: '2025-11-14 18:45',
    status: 'pending',
  },
];

export function RequestsPage() {
  const [requests, setRequests] = useState<LessonRequest[]>(mockRequests);

  const handleAcceptRequest = (requestId: string) => {
    setRequests(requests.map(req => 
      req.id === requestId ? { ...req, status: 'accepted' } : req
    ));
  };

  const handleDeclineRequest = (requestId: string) => {
    setRequests(requests.map(req => 
      req.id === requestId ? { ...req, status: 'declined' } : req
    ));
  };

  const pendingRequests = requests.filter(r => r.status === 'pending');
  const processedRequests = requests.filter(r => r.status !== 'pending');

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-neutral-900 mb-2">Запросы от учеников</h1>
        <p className="text-neutral-600">Управляй входящими запросами на уроки</p>
      </div>

      {/* Pending Requests */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-neutral-900">
            Новые запросы ({pendingRequests.length})
          </h3>
          {pendingRequests.length > 0 && (
            <Badge className="bg-yellow-100 text-yellow-700 border-yellow-200">
              <Clock className="w-3 h-3 mr-1" />
              Требуют ответа
            </Badge>
          )}
        </div>

        {pendingRequests.length > 0 ? (
          <div className="space-y-4">
            {pendingRequests.map(request => (
              <div
                key={request.id}
                className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-primary-100 hover:shadow-xl transition-all"
              >
                <div className="flex items-start gap-4 mb-4">
                  <img
                    src={request.studentAvatar}
                    alt={request.studentName}
                    className="w-16 h-16 rounded-full object-cover border-4 border-primary-200"
                  />
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h4 className="text-neutral-900 mb-1">{request.studentName}</h4>
                        <Badge className="bg-secondary-100 text-secondary-700 border-secondary-200">
                          {request.subject}
                        </Badge>
                      </div>
                      <p className="text-xs text-neutral-500">
                        {new Date(request.requestedAt).toLocaleDateString('ru-RU', {
                          day: 'numeric',
                          month: 'short',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4 mb-4 text-sm">
                      <div className="flex items-center gap-2 text-neutral-600">
                        <Calendar className="w-4 h-4 text-primary-500" />
                        <span>
                          {new Date(request.preferredDate).toLocaleDateString('ru-RU', {
                            weekday: 'long',
                            day: 'numeric',
                            month: 'long',
                          })}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-neutral-600">
                        <Clock className="w-4 h-4 text-accent-500" />
                        <span>{request.preferredTime} ({request.duration} мин)</span>
                      </div>
                    </div>

                    <div className="bg-primary-50 border border-primary-200 rounded-lg p-4 mb-4">
                      <p className="text-sm text-neutral-700">{request.message}</p>
                    </div>

                    <div className="flex gap-3">
                      <Button
                        onClick={() => handleAcceptRequest(request.id)}
                        className="flex-1 bg-green-500 hover:bg-green-600 text-white"
                      >
                        <Check className="w-4 h-4 mr-2" />
                        Принять запрос
                      </Button>
                      <Button
                        onClick={() => handleDeclineRequest(request.id)}
                        variant="outline"
                        className="flex-1 border-red-300 text-red-600 hover:bg-red-50"
                      >
                        <X className="w-4 h-4 mr-2" />
                        Отклонить
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <EmptyState
            title="Нет новых запросов"
            description="Когда ученики захотят записаться к тебе на урок, их запросы появятся здесь"
            animalType="fox"
          />
        )}
      </div>

      {/* Processed Requests */}
      {processedRequests.length > 0 && (
        <div>
          <h3 className="text-neutral-900 mb-4">
            Обработанные запросы ({processedRequests.length})
          </h3>
          <div className="space-y-3">
            {processedRequests.map(request => (
              <div
                key={request.id}
                className="bg-white/80 backdrop-blur-sm rounded-xl p-4 border border-neutral-200"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img
                      src={request.studentAvatar}
                      alt={request.studentName}
                      className="w-10 h-10 rounded-full object-cover border-2 border-primary-200"
                    />
                    <div>
                      <p className="text-sm text-neutral-900">{request.studentName}</p>
                      <p className="text-xs text-neutral-600">{request.subject}</p>
                    </div>
                  </div>
                  <Badge
                    className={
                      request.status === 'accepted'
                        ? 'bg-green-100 text-green-700 border-green-200'
                        : 'bg-red-100 text-red-700 border-red-200'
                    }
                  >
                    {request.status === 'accepted' ? 'Принято' : 'Отклонено'}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
