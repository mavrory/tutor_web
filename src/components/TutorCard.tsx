import { Star, Clock, DollarSign } from 'lucide-react';
import { Tutor } from '../lib/mock-data';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

interface TutorCardProps {
  tutor: Tutor;
  onViewDetails: (tutorId: string) => void;
}

export function TutorCard({ tutor, onViewDetails }: TutorCardProps) {
  return (
    <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all border border-primary-100">
      <div className="flex items-start gap-4 mb-4">
        <img
          src={tutor.avatar}
          alt={tutor.name}
          className="w-20 h-20 rounded-full object-cover border-4 border-primary-200"
        />
        <div className="flex-1">
          <h3 className="text-neutral-900 mb-1">{tutor.name}</h3>
          <div className="flex items-center gap-1 mb-2">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span className="text-neutral-700">{tutor.ratingAvg}</span>
            <span className="text-xs text-neutral-500">({tutor.reviewCount} отзывов)</span>
          </div>
          <div className="flex flex-wrap gap-1">
            {tutor.subjects.map((subject, index) => (
              <Badge key={index} className="bg-secondary-100 text-secondary-700 border-secondary-200">
                {subject}
              </Badge>
            ))}
          </div>
        </div>
      </div>

      <p className="text-sm text-neutral-600 mb-4 line-clamp-2">{tutor.bio}</p>

      <div className="flex items-center justify-between mb-4 text-sm">
        <div className="flex items-center gap-2 text-neutral-600">
          <Clock className="w-4 h-4" />
          <span>{tutor.experience} лет опыта</span>
        </div>
        <div className="flex items-center gap-1 text-primary-600">
          <DollarSign className="w-4 h-4" />
          <span>{tutor.pricePerHour} ₽/час</span>
        </div>
      </div>

      <Button
        onClick={() => onViewDetails(tutor.id)}
        className="w-full bg-gradient-to-r from-primary-500 to-secondary-500 hover:from-primary-600 hover:to-secondary-600 text-white"
      >
        Подробнее
      </Button>
    </div>
  );
}
