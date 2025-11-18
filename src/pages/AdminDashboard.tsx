import { BarChart3, Users, BookOpen, TrendingUp } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { analyticsReports, satisfactionData, knowledgeGrowthData, subjectPopularity } from '../lib/mock-data';

export function AdminDashboard() {
  const latestReport = analyticsReports[0];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-neutral-900 mb-2">Аналитика платформы</h1>
        <p className="text-neutral-600">Мониторинг эффективности и статистика</p>
      </div>

      {/* Key Metrics */}
      <div className="grid md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white/90 backdrop-blur-sm rounded-xl p-6 border border-primary-100 shadow-md">
          <div className="flex items-center justify-between mb-2">
            <div className="w-12 h-12 bg-gradient-to-br from-primary-300 to-secondary-300 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-white" />
            </div>
            <TrendingUp className="w-5 h-5 text-green-500" />
          </div>
          <p className="text-2xl text-neutral-900 mb-1">{latestReport.activeStudents}</p>
          <p className="text-sm text-neutral-600">Активных учеников</p>
        </div>

        <div className="bg-white/90 backdrop-blur-sm rounded-xl p-6 border border-accent-100 shadow-md">
          <div className="flex items-center justify-between mb-2">
            <div className="w-12 h-12 bg-gradient-to-br from-accent-300 to-primary-300 rounded-lg flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-white" />
            </div>
            <TrendingUp className="w-5 h-5 text-green-500" />
          </div>
          <p className="text-2xl text-neutral-900 mb-1">{latestReport.activeTutors}</p>
          <p className="text-sm text-neutral-600">Активных репетиторов</p>
        </div>

        <div className="bg-white/90 backdrop-blur-sm rounded-xl p-6 border border-secondary-100 shadow-md">
          <div className="flex items-center justify-between mb-2">
            <div className="w-12 h-12 bg-gradient-to-br from-secondary-300 to-accent-300 rounded-lg flex items-center justify-center">
              <BarChart3 className="w-6 h-6 text-white" />
            </div>
            <TrendingUp className="w-5 h-5 text-green-500" />
          </div>
          <p className="text-2xl text-neutral-900 mb-1">{latestReport.totalLessons}</p>
          <p className="text-sm text-neutral-600">Всего уроков</p>
        </div>

        <div className="bg-white/90 backdrop-blur-sm rounded-xl p-6 border border-primary-100 shadow-md">
          <div className="flex items-center justify-between mb-2">
            <div className="w-12 h-12 bg-gradient-to-br from-primary-400 to-secondary-400 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
          </div>
          <p className="text-2xl text-neutral-900 mb-1">{latestReport.logIndexId}</p>
          <p className="text-sm text-neutral-600">Индекс эффективности</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        {/* Satisfaction Chart */}
        <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-primary-100">
          <h3 className="text-neutral-900 mb-4">Средняя удовлетворенность</h3>
          <p className="text-sm text-neutral-600 mb-4">
            Текущее значение: <span className="text-primary-600">{latestReport.avgSatisfaction}/5.0</span>
          </p>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={satisfactionData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" />
              <XAxis dataKey="date" stroke="#737373" />
              <YAxis domain={[4, 5]} stroke="#737373" />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="value"
                stroke="#d63384"
                strokeWidth={3}
                dot={{ fill: '#d63384', r: 5 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Knowledge Growth Chart */}
        <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-accent-100">
          <h3 className="text-neutral-900 mb-4">Прогресс знаний учеников</h3>
          <p className="text-sm text-neutral-600 mb-4">
            Текущее значение: <span className="text-accent-600">{latestReport.avgKnowledgeGrowth}/5.0</span>
          </p>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={knowledgeGrowthData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" />
              <XAxis dataKey="date" stroke="#737373" />
              <YAxis domain={[4, 5]} stroke="#737373" />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="value"
                stroke="#14b8a6"
                strokeWidth={3}
                dot={{ fill: '#14b8a6', r: 5 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Subject Popularity */}
      <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-secondary-100 mb-8">
        <h3 className="text-neutral-900 mb-4">Популярность предметов</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={subjectPopularity}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" />
            <XAxis dataKey="subject" stroke="#737373" angle={-45} textAnchor="end" height={100} />
            <YAxis stroke="#737373" />
            <Tooltip />
            <Bar dataKey="count" fill="#8b5cf6" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Recent Reports */}
      <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-primary-100">
        <h3 className="text-neutral-900 mb-4">Последние отчеты</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-primary-200">
                <th className="text-left py-3 px-4 text-sm text-neutral-700">Дата генерации</th>
                <th className="text-left py-3 px-4 text-sm text-neutral-700">Удовлетворенность</th>
                <th className="text-left py-3 px-4 text-sm text-neutral-700">Прогресс знаний</th>
                <th className="text-left py-3 px-4 text-sm text-neutral-700">Всего уроков</th>
                <th className="text-left py-3 px-4 text-sm text-neutral-700">Индекс</th>
              </tr>
            </thead>
            <tbody>
              {analyticsReports.map((report) => (
                <tr key={report.id} className="border-b border-neutral-100 hover:bg-primary-50/50">
                  <td className="py-3 px-4 text-sm text-neutral-800">{report.generatedAt}</td>
                  <td className="py-3 px-4 text-sm text-primary-600">{report.avgSatisfaction}</td>
                  <td className="py-3 px-4 text-sm text-accent-600">{report.avgKnowledgeGrowth}</td>
                  <td className="py-3 px-4 text-sm text-neutral-800">{report.totalLessons}</td>
                  <td className="py-3 px-4 text-sm text-secondary-600">{report.logIndexId}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
