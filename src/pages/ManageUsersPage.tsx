import { Search, UserCheck, UserX } from 'lucide-react';
import { useState } from 'react';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';

interface User {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'tutor' | 'admin';
  status: 'active' | 'blocked';
  registeredAt: string;
}

const mockUsers: User[] = [
  { id: '1', name: 'Иван Соколов', email: 'ivan@example.com', role: 'student', status: 'active', registeredAt: '2025-10-01' },
  { id: '2', name: 'Анна Смирнова', email: 'anna@example.com', role: 'tutor', status: 'active', registeredAt: '2025-09-15' },
  { id: '3', name: 'Дмитрий Петров', email: 'dmitry@example.com', role: 'tutor', status: 'active', registeredAt: '2025-09-20' },
  { id: '4', name: 'Мария Кузнецова', email: 'maria@example.com', role: 'student', status: 'active', registeredAt: '2025-10-10' },
  { id: '5', name: 'Алексей Морозов', email: 'alexey@example.com', role: 'student', status: 'blocked', registeredAt: '2025-08-05' },
];

export function ManageUsersPage() {
  const [users, setUsers] = useState<User[]>(mockUsers);
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRole = roleFilter === 'all' || user.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  const handleToggleStatus = (userId: string) => {
    setUsers(users.map(user => 
      user.id === userId 
        ? { ...user, status: user.status === 'active' ? 'blocked' : 'active' }
        : user
    ));
  };

  const getRoleLabel = (role: string) => {
    switch (role) {
      case 'student': return 'Ученик';
      case 'tutor': return 'Репетитор';
      case 'admin': return 'Администратор';
      default: return role;
    }
  };

  const getRoleBadgeClass = (role: string) => {
    switch (role) {
      case 'student': return 'bg-primary-100 text-primary-700 border-primary-200';
      case 'tutor': return 'bg-accent-100 text-accent-700 border-accent-200';
      case 'admin': return 'bg-secondary-100 text-secondary-700 border-secondary-200';
      default: return 'bg-neutral-100 text-neutral-700 border-neutral-200';
    }
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-neutral-900 mb-2">Управление пользователями</h1>
        <p className="text-neutral-600">Управляй аккаунтами и ролями пользователей</p>
      </div>

      {/* Filters */}
      <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 mb-6 shadow-lg border border-primary-100">
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-neutral-700 mb-2">Поиск</label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
              <Input
                type="text"
                placeholder="Имя или email..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm text-neutral-700 mb-2">Роль</label>
            <Select value={roleFilter} onValueChange={setRoleFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Все роли" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Все роли</SelectItem>
                <SelectItem value="student">Ученики</SelectItem>
                <SelectItem value="tutor">Репетиторы</SelectItem>
                <SelectItem value="admin">Администраторы</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <p className="text-sm text-neutral-600">
            Найдено: <span className="text-neutral-900">{filteredUsers.length}</span> пользователей
          </p>
        </div>
      </div>

      {/* Users Table */}
      <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg border border-primary-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gradient-to-r from-primary-50 to-secondary-50 border-b border-primary-200">
                <th className="text-left py-4 px-6 text-sm text-neutral-700">Пользователь</th>
                <th className="text-left py-4 px-6 text-sm text-neutral-700">Email</th>
                <th className="text-left py-4 px-6 text-sm text-neutral-700">Роль</th>
                <th className="text-left py-4 px-6 text-sm text-neutral-700">Статус</th>
                <th className="text-left py-4 px-6 text-sm text-neutral-700">Дата регистрации</th>
                <th className="text-left py-4 px-6 text-sm text-neutral-700">Действия</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user) => (
                <tr key={user.id} className="border-b border-neutral-100 hover:bg-primary-50/30">
                  <td className="py-4 px-6">
                    <p className="text-sm text-neutral-900">{user.name}</p>
                  </td>
                  <td className="py-4 px-6">
                    <p className="text-sm text-neutral-600">{user.email}</p>
                  </td>
                  <td className="py-4 px-6">
                    <Badge className={getRoleBadgeClass(user.role)}>
                      {getRoleLabel(user.role)}
                    </Badge>
                  </td>
                  <td className="py-4 px-6">
                    <Badge className={user.status === 'active' 
                      ? 'bg-green-100 text-green-700 border-green-200' 
                      : 'bg-red-100 text-red-700 border-red-200'
                    }>
                      {user.status === 'active' ? 'Активен' : 'Заблокирован'}
                    </Badge>
                  </td>
                  <td className="py-4 px-6">
                    <p className="text-sm text-neutral-600">
                      {new Date(user.registeredAt).toLocaleDateString('ru-RU')}
                    </p>
                  </td>
                  <td className="py-4 px-6">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleToggleStatus(user.id)}
                      className={user.status === 'active'
                        ? 'border-red-300 text-red-600 hover:bg-red-50'
                        : 'border-green-300 text-green-600 hover:bg-green-50'
                      }
                    >
                      {user.status === 'active' ? (
                        <>
                          <UserX className="w-4 h-4 mr-2" /> Заблокировать
                        </>
                      ) : (
                        <>
                          <UserCheck className="w-4 h-4 mr-2" /> Разблокировать
                        </>
                      )}
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
