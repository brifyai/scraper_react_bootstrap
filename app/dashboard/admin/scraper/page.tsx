'use client';

import { useState } from 'react';
import { Settings, TestTube } from 'lucide-react';
import { SmartUrlTester } from '@/components/SmartUrlTester';
import { UrlsTableWithRetest } from '@/components/admin/UrlsTableWithRetest';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function AdminScraperPage() {
  return (
    <div className="container mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <Settings className="h-8 w-8 text-blue-600" />
            Herramientas de Scraping
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Gestiona URLs y configura métodos de extracción de contenido
          </p>
        </div>
      </div>

      {/* Tabs */}
      <Tabs defaultActiveKey="smart" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger eventKey="smart" className="flex items-center gap-2">
            <TestTube className="h-4 w-4" />
            Prueba Inteligente
          </TabsTrigger>
          <TabsTrigger eventKey="simple" className="flex items-center gap-2">
            <Settings className="h-4 w-4" />
            Configuración Manual
          </TabsTrigger>
          <TabsTrigger eventKey="management" className="flex items-center gap-2">
            <Settings className="h-4 w-4" />
            Gestionar URLs
          </TabsTrigger>
        </TabsList>

        <TabsContent eventKey="smart" className="space-y-6">
          <SmartUrlTester onUrlSaved={() => {
            // Actualizar la tabla cuando se guarde una URL
            console.log('URL guardada exitosamente');
          }} />
        </TabsContent>

        <TabsContent eventKey="simple" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Configuración Manual de Scraping</CardTitle>
              <CardDescription>
                Configura manualmente los parámetros de scraping para sitios específicos
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8">
                <Settings className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  Esta funcionalidad estará disponible próximamente.
                </p>
                <p className="text-sm text-gray-500">
                  Por ahora, utiliza la "Prueba Inteligente" que puede manejar configuraciones avanzadas automáticamente.
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent eventKey="management" className="space-y-6">
          <UrlsTableWithRetest />
        </TabsContent>
      </Tabs>
    </div>
  );
}
