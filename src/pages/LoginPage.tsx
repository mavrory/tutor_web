import { useState } from 'react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { PawPrint, ArrowLeft } from 'lucide-react';

interface LoginPageProps {
  onLogin: (role: 'student' | 'tutor' | 'admin') => void;
  onNavigate: (page: string) => void;
}

export function LoginPage({ onLogin, onNavigate }: LoginPageProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [isRegistering, setIsRegistering] = useState(false);

  const handleSubmit = (e: React.FormEvent, role: 'student' | 'tutor' | 'admin') => {
    e.preventDefault();
    // В реальном приложении здесь была бы проверка данных и регистрация/авторизация
    onLogin(role);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      {/* Back Button */}
      <button
        onClick={() => onNavigate('home')}
        className="fixed top-6 left-6 flex items-center gap-2 text-neutral-600 hover:text-primary-600 transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        <span>На главную</span>
      </button>

      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="w-16 h-16 bg-gradient-to-br from-primary-400 to-secondary-400 rounded-2xl flex items-center justify-center">
              <PawPrint className="w-10 h-10 text-white" />
            </div>
          </div>
          <h2 className="text-neutral-900 mb-2">
            {isRegistering ? 'Регистрация в TutorPaw' : 'Добро пожаловать в TutorPaw'}
          </h2>
          <p className="text-neutral-600">
            {isRegistering ? 'Создай аккаунт и начни учиться' : 'Войди в свой аккаунт'}
          </p>
        </div>

        <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-primary-100">
          {/* Toggle between Login and Register */}
          <div className="flex gap-2 mb-6 p-1 bg-neutral-100 rounded-lg">
            <button
              onClick={() => setIsRegistering(false)}
              className={`flex-1 py-2 rounded-lg transition-all ${
                !isRegistering
                  ? 'bg-white text-primary-600 shadow-sm'
                  : 'text-neutral-600'
              }`}
            >
              Вход
            </button>
            <button
              onClick={() => setIsRegistering(true)}
              className={`flex-1 py-2 rounded-lg transition-all ${
                isRegistering
                  ? 'bg-white text-primary-600 shadow-sm'
                  : 'text-neutral-600'
              }`}
            >
              Регистрация
            </button>
          </div>

          <Tabs defaultValue="student" className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-6">
              <TabsTrigger value="student">Ученик</TabsTrigger>
              <TabsTrigger value="tutor">Репетитор</TabsTrigger>
              <TabsTrigger value="admin">Админ</TabsTrigger>
            </TabsList>

            <TabsContent value="student">
              <form onSubmit={(e) => handleSubmit(e, 'student')} className="space-y-4">
                {isRegistering && (
                  <div>
                    <Label htmlFor="name-student">Имя</Label>
                    <Input
                      id="name-student"
                      type="text"
                      placeholder="Иван Иванов"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="mt-1"
                    />
                  </div>
                )}
                <div>
                  <Label htmlFor="email-student">Email</Label>
                  <Input
                    id="email-student"
                    type="email"
                    placeholder="ivan@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="password-student">Пароль</Label>
                  <Input
                    id="password-student"
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="mt-1"
                  />
                </div>
                {isRegistering && (
                  <div className="bg-primary-50 border border-primary-200 rounded-lg p-3">
                    <p className="text-xs text-primary-700">
                      ✨ Регистрируясь как ученик, ты получишь доступ к каталогу репетиторов и сможешь записываться на уроки
                    </p>
                  </div>
                )}
                <Button type="submit" className="w-full bg-gradient-to-r from-primary-500 to-secondary-500 hover:from-primary-600 hover:to-secondary-600 text-white">
                  {isRegistering ? 'Зарегистрироваться как ученик' : 'Войти как ученик'}
                </Button>
              </form>
            </TabsContent>

            <TabsContent value="tutor">
              <form onSubmit={(e) => handleSubmit(e, 'tutor')} className="space-y-4">
                {isRegistering && (
                  <div>
                    <Label htmlFor="name-tutor">Имя</Label>
                    <Input
                      id="name-tutor"
                      type="text"
                      placeholder="Анна Смирнова"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="mt-1"
                    />
                  </div>
                )}
                <div>
                  <Label htmlFor="email-tutor">Email</Label>
                  <Input
                    id="email-tutor"
                    type="email"
                    placeholder="tutor@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="password-tutor">Пароль</Label>
                  <Input
                    id="password-tutor"
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="mt-1"
                  />
                </div>
                {isRegistering && (
                  <div className="bg-accent-50 border border-accent-200 rounded-lg p-3">
                    <p className="text-xs text-accent-700">
                      ✨ Регистрируясь как репетитор, ты сможешь создать профиль, управлять расписанием и находить учеников
                    </p>
                  </div>
                )}
                <Button type="submit" className="w-full bg-gradient-to-r from-accent-500 to-secondary-500 hover:from-accent-600 hover:to-secondary-600 text-white">
                  {isRegistering ? 'Зарегистрироваться как репетитор' : 'Войти как репетитор'}
                </Button>
              </form>
            </TabsContent>

            <TabsContent value="admin">
              <form onSubmit={(e) => handleSubmit(e, 'admin')} className="space-y-4">
                {isRegistering && (
                  <div>
                    <Label htmlFor="name-admin">Имя</Label>
                    <Input
                      id="name-admin"
                      type="text"
                      placeholder="Администратор"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="mt-1"
                    />
                  </div>
                )}
                <div>
                  <Label htmlFor="email-admin">Email</Label>
                  <Input
                    id="email-admin"
                    type="email"
                    placeholder="admin@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="password-admin">Пароль</Label>
                  <Input
                    id="password-admin"
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="mt-1"
                  />
                </div>
                {isRegistering && (
                  <div className="bg-secondary-50 border border-secondary-200 rounded-lg p-3">
                    <p className="text-xs text-secondary-700">
                      ⚠️ Регистрация администраторов доступна только по приглашению
                    </p>
                  </div>
                )}
                <Button 
                  type="submit" 
                  className="w-full bg-gradient-to-r from-secondary-600 to-primary-600 hover:from-secondary-700 hover:to-primary-700 text-white"
                  disabled={isRegistering}
                >
                  {isRegistering ? 'Регистрация недоступна' : 'Войти как администратор'}
                </Button>
              </form>
            </TabsContent>
          </Tabs>
        </div>

        <div className="mt-6 text-center">
          <p className="text-sm text-neutral-600">
            {isRegistering ? 'Уже есть аккаунт?' : 'Нет аккаунта?'}{' '}
            <button 
              onClick={() => setIsRegistering(!isRegistering)}
              className="text-primary-600 hover:underline"
            >
              {isRegistering ? 'Войти' : 'Зарегистрироваться'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
