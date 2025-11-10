'use client';

import { useState } from 'react';
import { useAuthStore } from '@/stores/auth.store';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Search, 
  Plus, 
  Globe, 
  Rss,
  Calendar,
  TrendingUp,
  CheckCircle,
  AlertCircle,
  Clock,
  ExternalLink,
  Edit,
  Trash2,
  RefreshCw
} from 'lucide-react';

export default function MySourcesPage() {
  const { user } = useAuthStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [sources] = useState([
    {
      id: 1,
      name: 'La Tercera',
      url: 'https://www.latercera.com',
      description: 'Noticias nacionales e internacionales',
      category: 'Medio Nacional',
      isActive: true,
      lastScrape: '2024-03-15T10:30:00Z',
      status: 'success',
      articlesToday: 12,
      frequency: 'cada 2 horas'
    },
    {
      id: 2,
      name: 'El Mercurio',
      url: 'https://www.emol.com',
      description: 'Portal de noticias de El Mercurio',
      category: 'Medio Nacional',
      isActive: true,
      lastScrape: '2024-03-15T11:15:00Z',
      status: 'success',
      articlesToday: 8,
      frequency: 'cada 3 horas'
    },
    {
      id: 3,
      name: 'BioBioChile',
      url: 'https://www.biobiochile.cl',
      description: 'Radio y portal de noticias',
      category: 'Medio Regional',
      isActive: false,
      lastScrape: '2024-03-14T15:20:00Z',
      status: 'error',
      articlesToday: 0,
      frequency: 'manual'
    }
  ]);

  const filteredSources = sources.filter(source =>
    source.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    source.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    source.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const activeSources = sources.filter(s => s.isActive);
  const successfulSources = sources.filter(s => s.status === 'success');
  
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'success':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'error':
        return <AlertCircle className="h-4 w-4 text-red-600" />;
      case 'scraping':
        return <RefreshCw className="h-4 w-4 text-blue-600 animate-spin" />;
      default:
        return <Clock className="h-4 w-4 text-gray-400" />;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'success':
        return 'Funcionando';
      case 'error':
        return 'Error';
      case 'scraping':
        return 'Procesando';
      default:
        return 'Inactivo';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'success':
        return 'bg-green-100 text-green-800';
      case 'error':
        return 'bg-red-100 text-red-800';
      case 'scraping':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Mis Fuentes</h1>
        <p className="text-muted-foreground">
          Gestiona las fuentes de noticias que deseas monitorear
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Fuentes</CardTitle>
            <Globe className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{sources.length}</div>
            <p className="text-xs text-muted-foreground">
              {activeSources.length} activas
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Funcionando</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{successfulSources.length}</div>
            <p className="text-xs text-muted-foreground">
              {((successfulSources.length / sources.length) * 100).toFixed(0)}% éxito
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Artículos Hoy</CardTitle>
            <Rss className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {sources.reduce((sum, s) => sum + s.articlesToday, 0)}
            </div>
            <p className="text-xs text-muted-foreground">
              Últimas 24 horas
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Última Actualización</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">11:15</div>
            <p className="text-xs text-muted-foreground">
              Hace 15 min
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Search and Actions */}
      <div className="flex justify-between items-center">
        <div className="relative w-64">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Buscar fuentes..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Nueva Fuente
        </Button>
      </div>

      {/* Sources List */}
      <div className="grid gap-4">
        {filteredSources.map((source) => (
          <Card key={source.id} className="hover:shadow-md transition-shadow">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-muted">
                    <Globe className="h-5 w-5" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">{source.name}</CardTitle>
                    <CardDescription className="flex items-center gap-2">
                      <a 
                        href={source.url} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 hover:text-primary"
                      >
                        {source.url}
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </CardDescription>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge className={getStatusColor(source.status)}>
                    {getStatusIcon(source.status)}
                    <span className="ml-1">{getStatusText(source.status)}</span>
                  </Badge>
                  <Badge variant="outline">
                    {source.articlesToday} artículos
                  </Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  {source.description}
                </p>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <p className="font-medium">Categoría</p>
                    <p className="text-muted-foreground">{source.category}</p>
                  </div>
                  <div>
                    <p className="font-medium">Frecuencia</p>
                    <p className="text-muted-foreground">{source.frequency}</p>
                  </div>
                  <div>
                    <p className="font-medium">Último Scrape</p>
                    <p className="text-muted-foreground">
                      {new Date(source.lastScrape).toLocaleString('es-CL')}
                    </p>
                  </div>
                  <div>
                    <p className="font-medium">Estado</p>
                    <p className="text-muted-foreground">
                      {source.isActive ? 'Activa' : 'Inactiva'}
                    </p>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="gap-2">
                    <RefreshCw className="h-4 w-4" />
                    Actualizar
                  </Button>
                  <Button variant="outline" size="sm" className="gap-2">
                    <Edit className="h-4 w-4" />
                    Editar
                  </Button>
                  <Button variant="outline" size="sm" className="gap-2">
                    <Trash2 className="h-4 w-4" />
                    Eliminar
                  </Button>
                  <Button variant={source.isActive ? "outline" : "default"} size="sm" className="gap-2">
                    {source.isActive ? 'Desactivar' : 'Activar'}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredSources.length === 0 && (
        <Card>
          <CardContent className="text-center py-8">
            <Globe className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No se encontraron fuentes</h3>
            <p className="text-muted-foreground mb-4">
              {searchQuery 
                ? 'Intenta con otros términos de búsqueda'
                : 'Comienza agregando tu primera fuente de noticias'
              }
            </p>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Agregar Fuente
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Acciones Rápidas</CardTitle>
          <CardDescription>
            Gestiona todas tus fuentes de una vez
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Button variant="outline" className="h-20 flex flex-col gap-2">
              <RefreshCw className="h-6 w-6" />
              <span>Actualizar Todas</span>
            </Button>
            <Button variant="outline" className="h-20 flex flex-col gap-2">
              <CheckCircle className="h-6 w-6" />
              <span>Verificar Estado</span>
            </Button>
            <Button variant="outline" className="h-20 flex flex-col gap-2">
              <TrendingUp className="h-6 w-6" />
              <span>Estadísticas</span>
            </Button>
            <Button variant="outline" className="h-20 flex flex-col gap-2">
              <Rss className="h-6 w-6" />
              <span>Exportar RSS</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
