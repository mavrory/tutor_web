import { useState } from 'react';
import { Button } from '../components/ui/button';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Slider } from '../components/ui/slider';
import { lessons, surveys } from '../lib/mock-data';
import { EmptyState } from '../components/EmptyState';

export function SurveysPage() {
  const [satisfactionLevel, setSatisfactionLevel] = useState([3]);
  const [knowledgeGrowth, setKnowledgeGrowth] = useState([3]);
  const [comments, setComments] = useState('');

  const completedLessons = lessons.filter(l => 
    l.status === 'completed' && 
    !surveys.some(s => s.lessonId === l.id)
  );

  const handleSubmitSurvey = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Спасибо за участие в опросе!');
    setSatisfactionLevel([3]);
    setKnowledgeGrowth([3]);
    setComments('');
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-neutral-900 mb-2">Опросы удовлетворенности</h1>
        <p className="text-neutral-600">Помоги нам улучшить качество обучения на платформе</p>
      </div>

      <div className="max-w-3xl mx-auto">
        {completedLessons.length > 0 ? (
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-primary-100">
            <div className="mb-6">
              <h3 className="text-neutral-900 mb-2">Оцени свой последний урок</h3>
              <p className="text-sm text-neutral-600">
                Урок: <span className="text-neutral-900">{completedLessons[0].subject}</span> с {completedLessons[0].tutorName}
              </p>
            </div>

            <form onSubmit={handleSubmitSurvey} className="space-y-6">
              <div>
                <Label className="mb-2">
                  Уровень удовлетворенности: <span className="text-primary-600">{satisfactionLevel[0]}/5</span>
                </Label>
                <p className="text-xs text-neutral-500 mb-3">
                  Насколько ты доволен качеством проведенного урока?
                </p>
                <Slider
                  value={satisfactionLevel}
                  onValueChange={setSatisfactionLevel}
                  min={1}
                  max={5}
                  step={1}
                  className="mt-2"
                />
                <div className="flex justify-between mt-2 text-xs text-neutral-500">
                  <span>Очень недоволен</span>
                  <span>Очень доволен</span>
                </div>
              </div>

              <div>
                <Label className="mb-2">
                  Прогресс знаний: <span className="text-accent-600">{knowledgeGrowth[0]}/5</span>
                </Label>
                <p className="text-xs text-neutral-500 mb-3">
                  Насколько вырос уровень твоих знаний после урока?
                </p>
                <Slider
                  value={knowledgeGrowth}
                  onValueChange={setKnowledgeGrowth}
                  min={1}
                  max={5}
                  step={1}
                  className="mt-2"
                />
                <div className="flex justify-between mt-2 text-xs text-neutral-500">
                  <span>Не вырос</span>
                  <span>Значительно вырос</span>
                </div>
              </div>

              <div>
                <Label htmlFor="survey-comments">Дополнительные комментарии</Label>
                <Textarea
                  id="survey-comments"
                  value={comments}
                  onChange={(e) => setComments(e.target.value)}
                  placeholder="Расскажи подробнее о своем опыте..."
                  rows={5}
                  className="mt-1"
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-primary-500 to-secondary-500 hover:from-primary-600 hover:to-secondary-600 text-white"
              >
                Отправить опрос
              </Button>
            </form>
          </div>
        ) : (
          <EmptyState
            title="Нет доступных опросов"
            description="После завершения урока здесь появится опрос для оценки качества обучения"
            animalType="fox"
          />
        )}

        {/* Completed Surveys */}
        {surveys.length > 0 && (
          <div className="mt-8 bg-white/90 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-accent-100">
            <h3 className="text-neutral-900 mb-4">Мои отправленные опросы ({surveys.length})</h3>
            <div className="space-y-4">
              {surveys.map(survey => (
                <div
                  key={survey.id}
                  className="border border-neutral-200 rounded-lg p-4"
                >
                  <div className="flex justify-between items-start mb-2">
                    <p className="text-sm text-neutral-900">
                      Отправлено: {new Date(survey.submittedAt).toLocaleDateString('ru-RU')}
                    </p>
                    <div className="flex gap-4 text-sm">
                      <span className="text-primary-600">
                        Удовл.: {survey.satisfactionLevel}/5
                      </span>
                      <span className="text-accent-600">
                        Прогресс: {survey.knowledgeGrowth}/5
                      </span>
                    </div>
                  </div>
                  {survey.comments && (
                    <p className="text-sm text-neutral-600 mt-2">{survey.comments}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
