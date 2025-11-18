import { useState } from 'react';
import { Search } from 'lucide-react';
import { Input } from '../components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { TutorCard } from '../components/TutorCard';
import { tutors, subjects } from '../lib/mock-data';
import { Slider } from '../components/ui/slider';

interface CatalogPageProps {
  onViewTutorDetails: (tutorId: string) => void;
}

export function CatalogPage({ onViewTutorDetails }: CatalogPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('all');
  const [priceRange, setPriceRange] = useState([1000, 3000]);

  const filteredTutors = tutors.filter(tutor => {
    const matchesSearch = tutor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         tutor.bio.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSubject = selectedSubject === 'all' || tutor.subjects.includes(selectedSubject);
    const matchesPrice = tutor.pricePerHour >= priceRange[0] && tutor.pricePerHour <= priceRange[1];
    
    return matchesSearch && matchesSubject && matchesPrice;
  });

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-neutral-900 mb-2">Катало�� репетиторов</h1>
        <p className="text-neutral-600">Найди идеального репетитора для твоих целей</p>
      </div>

      {/* Filters */}
      <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 mb-6 shadow-lg border border-primary-100">
        <div className="grid md:grid-cols-3 gap-4 mb-6">
          <div>
            <label className="block text-sm text-neutral-700 mb-2">Поиск</label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
              <Input
                type="text"
                placeholder="Имя или описание..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm text-neutral-700 mb-2">Предмет</label>
            <Select value={selectedSubject} onValueChange={setSelectedSubject}>
              <SelectTrigger>
                <SelectValue placeholder="Все предметы" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Все предметы</SelectItem>
                {subjects.map(subject => (
                  <SelectItem key={subject.id} value={subject.name}>
                    {subject.icon} {subject.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="block text-sm text-neutral-700 mb-2">
              Цена: {priceRange[0]} - {priceRange[1]} ₽/час
            </label>
            <Slider
              value={priceRange}
              onValueChange={setPriceRange}
              min={500}
              max={5000}
              step={100}
              className="mt-3"
            />
          </div>
        </div>

        <div className="flex items-center justify-between">
          <p className="text-sm text-neutral-600">
            Найдено: <span className="text-neutral-900">{filteredTutors.length}</span> репетиторов
          </p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedSubject('all');
              setPriceRange([1000, 3000]);
            }}
            className="text-sm text-primary-600 hover:underline"
          >
            Сбросить фильтры
          </button>
        </div>
      </div>

      {/* Tutors Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTutors.map(tutor => (
          <TutorCard
            key={tutor.id}
            tutor={tutor}
            onViewDetails={onViewTutorDetails}
          />
        ))}
      </div>

      {filteredTutors.length === 0 && (
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-12 text-center border border-primary-100">
          <p className="text-neutral-600">Репетиторы не найдены. Попробуй изменить фильтры.</p>
        </div>
      )}
    </div>
  );
}
