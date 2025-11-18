import { useState } from 'react';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { subjects as initialSubjects } from '../lib/mock-data';

interface Subject {
  id: string;
  name: string;
  icon: string;
}

export function ManageSubjectsPage() {
  const [subjects, setSubjects] = useState<Subject[]>(initialSubjects);
  const [isAdding, setIsAdding] = useState(false);
  const [newSubject, setNewSubject] = useState({ name: '', icon: '' });
  const [editingId, setEditingId] = useState<string | null>(null);

  const handleAddSubject = () => {
    if (newSubject.name && newSubject.icon) {
      setSubjects([...subjects, {
        id: String(subjects.length + 1),
        name: newSubject.name,
        icon: newSubject.icon,
      }]);
      setNewSubject({ name: '', icon: '' });
      setIsAdding(false);
    }
  };

  const handleDeleteSubject = (id: string) => {
    if (confirm('Вы уверены, что хотите удалить этот предмет?')) {
      setSubjects(subjects.filter(s => s.id !== id));
    }
  };

  const handleEditSubject = (id: string) => {
    setEditingId(editingId === id ? null : id);
  };

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-neutral-900 mb-2">Управление предметами</h1>
          <p className="text-neutral-600">Добавляй, редактируй или удаляй предметы</p>
        </div>
        <Button
          onClick={() => setIsAdding(!isAdding)}
          className="bg-gradient-to-r from-primary-500 to-secondary-500 hover:from-primary-600 hover:to-secondary-600 text-white"
        >
          <Plus className="w-4 h-4 mr-2" />
          Добавить предмет
        </Button>
      </div>

      {/* Add New Subject Form */}
      {isAdding && (
        <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 mb-6 shadow-lg border border-primary-100">
          <h3 className="text-neutral-900 mb-4">Новый предмет</h3>
          <div className="grid md:grid-cols-2 gap-4 mb-4">
            <div>
              <Label htmlFor="subject-name">Название предмета</Label>
              <Input
                id="subject-name"
                value={newSubject.name}
                onChange={(e) => setNewSubject({ ...newSubject, name: e.target.value })}
                placeholder="Например: География"
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="subject-icon">Иконка (эмодзи)</Label>
              <Input
                id="subject-icon"
                value={newSubject.icon}
                onChange={(e) => setNewSubject({ ...newSubject, icon: e.target.value })}
                placeholder="🌍"
                className="mt-1"
              />
            </div>
          </div>
          <div className="flex gap-2">
            <Button onClick={handleAddSubject} className="bg-green-500 hover:bg-green-600 text-white">
              Сохранить
            </Button>
            <Button onClick={() => setIsAdding(false)} variant="outline">
              Отмена
            </Button>
          </div>
        </div>
      )}

      {/* Subjects Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {subjects.map((subject) => (
          <div
            key={subject.id}
            className="bg-white/90 backdrop-blur-sm rounded-xl p-6 shadow-md border border-primary-100 hover:shadow-lg transition-all"
          >
            {editingId === subject.id ? (
              <div className="space-y-3">
                <Input
                  value={subject.name}
                  onChange={(e) => setSubjects(subjects.map(s => 
                    s.id === subject.id ? { ...s, name: e.target.value } : s
                  ))}
                  className="mb-2"
                />
                <Input
                  value={subject.icon}
                  onChange={(e) => setSubjects(subjects.map(s => 
                    s.id === subject.id ? { ...s, icon: e.target.value } : s
                  ))}
                />
                <Button
                  onClick={() => setEditingId(null)}
                  size="sm"
                  className="w-full bg-green-500 hover:bg-green-600 text-white"
                >
                  Готово
                </Button>
              </div>
            ) : (
              <>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary-200 to-secondary-200 rounded-full flex items-center justify-center text-2xl">
                    {subject.icon}
                  </div>
                  <h4 className="text-neutral-900 flex-1">{subject.name}</h4>
                </div>

                <div className="flex gap-2">
                  <Button
                    onClick={() => handleEditSubject(subject.id)}
                    size="sm"
                    variant="outline"
                    className="flex-1 border-primary-300 text-primary-600 hover:bg-primary-50"
                  >
                    <Pencil className="w-4 h-4 mr-2" />
                    Изменить
                  </Button>
                  <Button
                    onClick={() => handleDeleteSubject(subject.id)}
                    size="sm"
                    variant="outline"
                    className="flex-1 border-red-300 text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="w-4 h-4 mr-2" />
                    Удалить
                  </Button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>

      {subjects.length === 0 && (
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-12 text-center border border-primary-100">
          <p className="text-neutral-600">Предметы не найдены. Добавьте первый предмет!</p>
        </div>
      )}
    </div>
  );
}
