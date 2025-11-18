import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { LessonCard } from '../components/LessonCard';
import { EmptyState } from '../components/EmptyState';
import { lessons } from '../lib/mock-data';

export function MyLessonsPage() {
  const scheduledLessons = lessons.filter(l => l.status === 'scheduled');
  const completedLessons = lessons.filter(l => l.status === 'completed');
  const cancelledLessons = lessons.filter(l => l.status === 'cancelled');
  const pendingLessons = lessons.filter(l => l.status === 'pending');

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-neutral-900 mb-2">Мои уроки</h1>
        <p className="text-neutral-600">Управляй своим расписанием и историей уроков</p>
      </div>

      <Tabs defaultValue="scheduled" className="w-full">
        <TabsList className="mb-6">
          <TabsTrigger value="scheduled">
            Запланированные ({scheduledLessons.length})
          </TabsTrigger>
          <TabsTrigger value="pending">
            Ожидают подтверждения ({pendingLessons.length})
          </TabsTrigger>
          <TabsTrigger value="completed">
            Завершенные ({completedLessons.length})
          </TabsTrigger>
          <TabsTrigger value="cancelled">
            Отмененные ({cancelledLessons.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="scheduled">
          {scheduledLessons.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {scheduledLessons.map(lesson => (
                <LessonCard key={lesson.id} lesson={lesson} viewType="student" />
              ))}
            </div>
          ) : (
            <EmptyState
              title="Нет запланированных уроков"
              description="Найди репетитора и забронируй свой первый урок!"
              animalType="fox"
            />
          )}
        </TabsContent>

        <TabsContent value="pending">
          {pendingLessons.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {pendingLessons.map(lesson => (
                <LessonCard key={lesson.id} lesson={lesson} viewType="student" />
              ))}
            </div>
          ) : (
            <EmptyState
              title="Нет ожидающих уроков"
              description="Здесь будут отображаться уроки, ожидающие подтверждения репетитора"
              animalType="raccoon"
            />
          )}
        </TabsContent>

        <TabsContent value="completed">
          {completedLessons.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {completedLessons.map(lesson => (
                <LessonCard key={lesson.id} lesson={lesson} viewType="student" />
              ))}
            </div>
          ) : (
            <EmptyState
              title="Нет завершенных уроков"
              description="После завершения уроков они появятся здесь"
              animalType="panda"
            />
          )}
        </TabsContent>

        <TabsContent value="cancelled">
          {cancelledLessons.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {cancelledLessons.map(lesson => (
                <LessonCard key={lesson.id} lesson={lesson} viewType="student" />
              ))}
            </div>
          ) : (
            <EmptyState
              title="Нет отмененных уроков"
              description="Отличная новость! У тебя не было отмененных уроков"
              animalType="cat"
            />
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
