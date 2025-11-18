import { Star } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Textarea } from '../components/ui/textarea';
import { Label } from '../components/ui/label';
import { ReviewCard } from '../components/ReviewCard';
import { EmptyState } from '../components/EmptyState';
import { reviews, lessons } from '../lib/mock-data';
import { useState } from 'react';

export function MyReviewsPage() {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');

  const myReviews = reviews.filter(r => r.studentId === 's1');
  const completedLessonsWithoutReview = lessons.filter(l => 
    l.status === 'completed' && 
    !myReviews.some(r => r.tutorId === l.tutorId)
  );

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    // В реальном приложении здесь была бы отправка отзыва
    alert('Спасибо за отзыв!');
    setRating(0);
    setComment('');
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-neutral-900 mb-2">Мои отзывы</h1>
        <p className="text-neutral-600">Оставляй отзывы о своих занятиях с репетиторами</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Review Form */}
        <div className="lg:col-span-1">
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-primary-100 sticky top-6">
            <h3 className="text-neutral-900 mb-4">Оставить отзыв</h3>
            
            {completedLessonsWithoutReview.length > 0 ? (
              <form onSubmit={handleSubmitReview} className="space-y-4">
                <div>
                  <Label>Репетитор</Label>
                  <select className="w-full mt-1 px-3 py-2 border border-neutral-300 rounded-lg">
                    {completedLessonsWithoutReview.map(lesson => (
                      <option key={lesson.id} value={lesson.tutorId}>
                        {lesson.tutorName}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <Label>Оценка</Label>
                  <div className="flex gap-2 mt-2">
                    {[1, 2, 3, 4, 5].map((value) => (
                      <button
                        key={value}
                        type="button"
                        onClick={() => setRating(value)}
                        className="focus:outline-none"
                      >
                        <Star
                          className={`w-8 h-8 transition-colors ${
                            value <= rating
                              ? 'fill-yellow-400 text-yellow-400'
                              : 'text-neutral-300'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <Label htmlFor="comment">Комментарий</Label>
                  <Textarea
                    id="comment"
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Расскажи о своем опыте занятий..."
                    rows={5}
                    className="mt-1"
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-gradient-to-r from-primary-500 to-secondary-500 hover:from-primary-600 hover:to-secondary-600 text-white"
                  disabled={rating === 0 || !comment.trim()}
                >
                  Отправить отзыв
                </Button>
              </form>
            ) : (
              <div className="text-center py-8">
                <p className="text-sm text-neutral-600">
                  У тебя нет завершенных уроков для отзыва
                </p>
              </div>
            )}
          </div>
        </div>

        {/* My Reviews List */}
        <div className="lg:col-span-2">
          <h3 className="text-neutral-900 mb-4">Мои отзывы ({myReviews.length})</h3>
          {myReviews.length > 0 ? (
            <div className="space-y-4">
              {myReviews.map(review => (
                <ReviewCard key={review.id} review={review} />
              ))}
            </div>
          ) : (
            <EmptyState
              title="У тебя пока нет отзывов"
              description="После завершения урока ты сможешь оставить отзыв о репетиторе"
              animalType="panda"
            />
          )}
        </div>
      </div>
    </div>
  );
}
