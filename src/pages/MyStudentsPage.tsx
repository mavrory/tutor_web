import { useState } from 'react';
import { Star, TrendingUp, Calendar, MessageSquare, Search } from 'lucide-react';
import { Input } from '../components/ui/input';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { ReviewCard } from '../components/ReviewCard';
import { reviews } from '../lib/mock-data';

interface Student {
  id: string;
  name: string;
  avatar: string;
  subject: string;
  totalLessons: number;
  completedLessons: number;
  rating: number;
  progress: number;
  joinedDate: string;
  nextLesson?: {
    date: string;
    time: string;
  };
}

const mockStudents: Student[] = [
  {
    id: 's1',
    name: 'Иван Соколов',
    avatar: 'https://images.unsplash.com/photo-1643899348858-43ac198cdf18?w=200',
    subject: 'Математика',
    totalLessons: 12,
    completedLessons: 10,
    rating: 5,
    progress: 85,
    joinedDate: '2025-10-01',
    nextLesson: {
      date: '2025-11-16',
      time: '15:00',
    },
  },
  {
    id: 's2',
    name: 'Мария Кузнецова',
    avatar: 'https://images.unsplash.com/photo-1683418925797-4c489d50baf2?w=200',
    subject: 'Физика',
    totalLessons: 8,
    completedLessons: 7,
    rating: 5,
    progress: 78,
    joinedDate: '2025-10-10',
    nextLesson: {
      date: '2025-11-17',
      time: '16:00',
    },
  },
  {
    id: 's3',
    name: 'Алексей Морозов',
    avatar: 'https://images.unsplash.com/photo-1599951420058-5ec049a03e20?w=200',
    subject: 'Математика',
    totalLessons: 15,
    completedLessons: 15,
    rating: 4,
    progress: 92,
    joinedDate: '2025-09-15',
  },
  {
    id: 's4',
    name: 'Елена Новикова',
    avatar: 'https://images.unsplash.com/photo-1613206468203-fa00870edf79?w=200',
    subject: 'Математика',
    totalLessons: 5,
    completedLessons: 4,
    rating: 5,
    progress: 70,
    joinedDate: '2025-11-01',
    nextLesson: {
      date: '2025-11-18',
      time: '14:30',
    },
  },
];

export function MyStudentsPage() {
  const [students] = useState<Student[]>(mockStudents);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);

  const filteredStudents = students.filter(student =>
    student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    student.subject.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const studentReviews = selectedStudent 
    ? reviews.filter(r => r.studentId === selectedStudent.id)
    : [];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-neutral-900 mb-2">Мои ученики</h1>
        <p className="text-neutral-600">Отслеживай прогресс своих учеников</p>
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white/90 backdrop-blur-sm rounded-xl p-5 border border-primary-100 shadow-md">
          <p className="text-sm text-neutral-600 mb-1">Всего учеников</p>
          <p className="text-3xl text-primary-600">{students.length}</p>
        </div>

        <div className="bg-white/90 backdrop-blur-sm rounded-xl p-5 border border-accent-100 shadow-md">
          <p className="text-sm text-neutral-600 mb-1">Активных учеников</p>
          <p className="text-3xl text-accent-600">
            {students.filter(s => s.nextLesson).length}
          </p>
        </div>

        <div className="bg-white/90 backdrop-blur-sm rounded-xl p-5 border border-secondary-100 shadow-md">
          <p className="text-sm text-neutral-600 mb-1">Всего уроков</p>
          <p className="text-3xl text-secondary-600">
            {students.reduce((sum, s) => sum + s.completedLessons, 0)}
          </p>
        </div>

        <div className="bg-white/90 backdrop-blur-sm rounded-xl p-5 border border-primary-100 shadow-md">
          <p className="text-sm text-neutral-600 mb-1">Средний прогресс</p>
          <p className="text-3xl text-green-600">
            {Math.round(students.reduce((sum, s) => sum + s.progress, 0) / students.length)}%
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Students List */}
        <div className="lg:col-span-2">
          <div className="mb-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
              <Input
                type="text"
                placeholder="Поиск учеников..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          <div className="space-y-4">
            {filteredStudents.map(student => (
              <div
                key={student.id}
                onClick={() => setSelectedStudent(student)}
                className={`bg-white/90 backdrop-blur-sm rounded-xl p-6 shadow-md border transition-all cursor-pointer ${
                  selectedStudent?.id === student.id
                    ? 'border-primary-400 shadow-lg'
                    : 'border-primary-100 hover:shadow-lg'
                }`}
              >
                <div className="flex items-start gap-4">
                  <img
                    src={student.avatar}
                    alt={student.name}
                    className="w-16 h-16 rounded-full object-cover border-4 border-primary-200"
                  />
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h4 className="text-neutral-900 mb-1">{student.name}</h4>
                        <Badge className="bg-secondary-100 text-secondary-700 border-secondary-200">
                          {student.subject}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < student.rating
                                ? 'fill-yellow-400 text-yellow-400'
                                : 'text-neutral-300'
                            }`}
                          />
                        ))}
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4 mb-4">
                      <div className="flex items-center gap-2 text-sm text-neutral-600">
                        <Calendar className="w-4 h-4 text-primary-500" />
                        <span>
                          {student.completedLessons}/{student.totalLessons} уроков
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-neutral-600">
                        <TrendingUp className="w-4 h-4 text-green-500" />
                        <span>Прогресс: {student.progress}%</span>
                      </div>
                    </div>

                    {student.nextLesson && (
                      <div className="bg-accent-50 border border-accent-200 rounded-lg p-3">
                        <p className="text-xs text-accent-700 mb-1">Следующий урок:</p>
                        <p className="text-sm text-accent-900">
                          {new Date(student.nextLesson.date).toLocaleDateString('ru-RU', {
                            day: 'numeric',
                            month: 'long',
                          })}{' '}
                          в {student.nextLesson.time}
                        </p>
                      </div>
                    )}

                    {!student.nextLesson && (
                      <div className="bg-neutral-50 border border-neutral-200 rounded-lg p-3">
                        <p className="text-xs text-neutral-600">Нет запланированных уроков</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Student Details Sidebar */}
        <div>
          {selectedStudent ? (
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-primary-100 sticky top-6">
              <div className="text-center mb-6">
                <img
                  src={selectedStudent.avatar}
                  alt={selectedStudent.name}
                  className="w-24 h-24 rounded-full object-cover border-4 border-primary-200 mx-auto mb-4"
                />
                <h3 className="text-neutral-900 mb-2">{selectedStudent.name}</h3>
                <Badge className="bg-secondary-100 text-secondary-700 border-secondary-200">
                  {selectedStudent.subject}
                </Badge>
              </div>

              <div className="space-y-4 mb-6">
                <div className="bg-primary-50 border border-primary-200 rounded-lg p-4">
                  <p className="text-xs text-primary-700 mb-1">Занимается с</p>
                  <p className="text-sm text-primary-900">
                    {new Date(selectedStudent.joinedDate).toLocaleDateString('ru-RU', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric',
                    })}
                  </p>
                </div>

                <div className="bg-accent-50 border border-accent-200 rounded-lg p-4">
                  <p className="text-xs text-accent-700 mb-2">Прогресс</p>
                  <div className="flex items-center gap-3">
                    <div className="flex-1 bg-white rounded-full h-2 overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-accent-400 to-primary-400 transition-all"
                        style={{ width: `${selectedStudent.progress}%` }}
                      />
                    </div>
                    <span className="text-sm text-accent-900">{selectedStudent.progress}%</span>
                  </div>
                </div>

                <div className="bg-secondary-50 border border-secondary-200 rounded-lg p-4">
                  <p className="text-xs text-secondary-700 mb-1">Завершено уроков</p>
                  <p className="text-2xl text-secondary-900">
                    {selectedStudent.completedLessons}
                  </p>
                </div>
              </div>

              <Button className="w-full bg-gradient-to-r from-primary-500 to-secondary-500 hover:from-primary-600 hover:to-secondary-600 text-white mb-3">
                <MessageSquare className="w-4 h-4 mr-2" />
                Написать сообщение
              </Button>

              {studentReviews.length > 0 && (
                <div className="mt-6 pt-6 border-t border-primary-200">
                  <h5 className="text-neutral-900 mb-3">Отзывы ученика</h5>
                  <div className="space-y-3">
                    {studentReviews.map(review => (
                      <ReviewCard key={review.id} review={review} />
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-12 text-center border border-primary-100">
              <p className="text-neutral-600">Выбери ученика, чтобы увидеть детали</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
