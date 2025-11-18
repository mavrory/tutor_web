import { Star } from 'lucide-react';
import { Review } from '../lib/mock-data';

interface ReviewCardProps {
  review: Review;
}

export function ReviewCard({ review }: ReviewCardProps) {
  return (
    <div className="bg-white/90 backdrop-blur-sm rounded-xl p-5 shadow-md border border-primary-100">
      <div className="flex items-start gap-4 mb-3">
        <img
          src={review.studentAvatar}
          alt={review.studentName}
          className="w-12 h-12 rounded-full object-cover border-2 border-primary-200"
        />
        <div className="flex-1">
          <div className="flex items-center justify-between mb-1">
            <h5 className="text-neutral-900">{review.studentName}</h5>
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-4 h-4 ${
                    i < review.rating
                      ? 'fill-yellow-400 text-yellow-400'
                      : 'text-neutral-300'
                  }`}
                />
              ))}
            </div>
          </div>
          <p className="text-xs text-neutral-500">
            {new Date(review.datePosted).toLocaleDateString('ru-RU', {
              day: 'numeric',
              month: 'long',
              year: 'numeric',
            })}
          </p>
        </div>
      </div>
      <p className="text-sm text-neutral-700">{review.comment}</p>
    </div>
  );
}
