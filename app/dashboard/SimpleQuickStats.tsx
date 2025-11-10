'use client';

import { useState, useEffect } from 'react';

export default function SimpleQuickStats() {
  const [stats, setStats] = useState({
    total: 0,
    today: 0,
    thisWeek: 0,
    categories: 0
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simular datos por ahora
    setTimeout(() => {
      setStats({
        total: 150,
        today: 12,
        thisWeek: 85,
        categories: 8
      });
      setIsLoading(false);
    }, 1000);
  }, []);

  const statData = [
    { icon: '📰', value: stats.total, label: 'Total de Noticias' },
    { icon: '🔥', value: stats.today, label: 'Noticias de Hoy' },
    { icon: '📅', value: stats.thisWeek, label: 'Esta Semana' },
    { icon: '🏷️', value: stats.categories, label: 'Categorías' }
  ];

  if (isLoading) {
    return (
      <div className="space-y-4">
        <h3 className="text-2xl font-bold">Estadísticas Rápidas (Loading...)</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {Array(4).fill(0).map((_, i) => (
            <div key={i} className="bg-gray-100 border border-gray-200 rounded-lg p-6 animate-pulse">
              <div className="h-12 bg-gray-200 rounded mb-2"></div>
              <div className="h-6 bg-gray-200 rounded w-20 mb-1"></div>
              <div className="h-4 bg-gray-200 rounded w-32"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h3 className="text-2xl font-bold">Estadísticas Rápidas</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {statData.map((stat, index) => (
          <div key={index} className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-xl">
                {stat.icon}
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}