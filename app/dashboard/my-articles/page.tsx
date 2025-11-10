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
  FileText, 
  Calendar,
  Clock,
  Star,
  Download,
  Share2,
  Filter,
  SortAsc,
  Eye,
  Edit,
  Trash2,
  ExternalLink,
  Bookmark,
  Tag
} from 'lucide-react';

export default function MyArticlesPage() {
  const { user } = useAuthStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('date');
  const [articles] = useState([
    {
      id: 1,
      title: 'Nueva inversión en tecnología verde revoluciona el mercado energético',
      summary: 'Una empresa chilena anuncia una inversión millonaria en tecnología de energías renovables que promete cambiar el panorama energético del país.',
      content: 'La iniciativa incluye el desarrollo de paneles solares más eficientes y sistemas de almacenamiento de energía de última generación...',
      source: 'La Tercera',
      url: 'https://www.latercera.com/tecnologia/inversion-verde-2024',
      publishedDate: '2024-03-15T14:30:00Z',
      savedDate: '2024-03-15T15:00:00Z',
      category: 'Tecnología',
      tags: ['energía', 'inversión', 'Chile', 'tecnología'],
      sentiment: 'positive',
      isStarred: true,
      isRead: true,
      wordCount: 1250,
      readTime: 5
    },
    {
      id: 2,
      title: 'Crisis hídrica: Nuevas medidas del gobierno para enfrentar la sequía',
      summary: 'El gobierno anuncia un plan integral para abordar la crisis del agua que afecta a múltiples regiones del país.',
      content: 'Las medidas incluyen la construcción de nuevas plantas desaladoras, sistemas de reciclaje de agua y campañas de conciencia pública...',
      source: 'El Mercurio',
      url: 'https://www.emol.com/actualidad/nacional/2024/03/crisis-hidrica-gobierno',
      publishedDate: '2024-03-15T10:15:00Z',
      savedDate: '2024-03-15T11:30:00Z',
      category: 'Política',
      tags: ['agua', 'gobierno', 'sequía', 'medidas'],
      sentiment: 'neutral',
      isStarred: false,
      isRead: false,
      wordCount: 890,
      readTime: 3
    },
    {
      id: 3,
      title: 'Startup chilena logra financiamiento para expandir sus servicios en Latinoamérica',
      summary: 'La empresa de servicios digitales recibe inversión de fondo internacional para crecer en la región.',
      content: 'La startup, especializada en soluciones de comercio electrónico para pequeñas empresas, planea abrir oficinas en Colombia, Perú y Argentina...',
      source: 'DF Mas',
      url: 'https://dfmas.df.cl/negocios/startup-chilena-financiamiento',
      publishedDate: '2024-03-14T16:45:00Z',
      savedDate: '2024-03-14T17:00:00Z',
      category: 'Negocios',
      tags: ['startup', 'financiamiento', 'expansión', 'latinoamérica'],
      sentiment: 'positive',
      isStarred: true,
      isRead: true,
      wordCount: 750,
      readTime: 3
    }
  ]);

  const categories = ['all', ...Array.from(new Set(articles.map(a => a.category)))];
  
  const filteredArticles = articles.filter(article => {
    const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         article.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         article.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || article.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const sortedArticles = [...filteredArticles].sort((a, b) => {
    switch (sortBy) {
      case 'date':
        return new Date(b.savedDate).getTime() - new Date(a.savedDate).getTime();
      case 'title':
        return a.title.localeCompare(b.title);
      case 'source':
        return a.source.localeCompare(b.source);
      case 'readTime':
        return b.readTime - a.readTime;
      default:
        return 0;
    }
  });

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'positive':
        return 'bg-green-100 text-green-800';
      case 'negative':
        return 'bg-red-100 text-red-800';
      case 'neutral':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getSentimentText = (sentiment: string) => {
    switch (sentiment) {
      case 'positive':
        return 'Positivo';
      case 'negative':
        return 'Negativo';
      case 'neutral':
        return 'Neutral';
      default:
        return 'Desconocido';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('es-CL', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Mis Artículos</h1>
        <p className="text-muted-foreground">
          Explora y gestiona todos los artículos que has guardado
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Artículos</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{articles.length}</div>
            <p className="text-xs text-muted-foreground">
              {articles.filter(a => !a.isRead).length} sin leer
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Favoritos</CardTitle>
            <Star className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {articles.filter(a => a.isStarred).length}
            </div>
            <p className="text-xs text-muted-foreground">
              Marcados como importantes
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Esta Semana</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {articles.filter(a => {
                const weekAgo = new Date();
                weekAgo.setDate(weekAgo.getDate() - 7);
                return new Date(a.savedDate) > weekAgo;
              }).length}
            </div>
            <p className="text-xs text-muted-foreground">
              Últimos 7 días
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tiempo de Lectura</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {articles.reduce((sum, a) => sum + a.readTime, 0)}min
            </div>
            <p className="text-xs text-muted-foreground">
              Total guardado
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Search */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Buscar artículos..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        
        <select 
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="px-3 py-2 border rounded-md bg-background"
        >
          {categories.map(category => (
            <option key={category} value={category}>
              {category === 'all' ? 'Todas las categorías' : category}
            </option>
          ))}
        </select>
        
        <select 
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="px-3 py-2 border rounded-md bg-background"
        >
          <option value="date">Ordenar por fecha</option>
          <option value="title">Ordenar por título</option>
          <option value="source">Ordenar por fuente</option>
          <option value="readTime">Ordenar por tiempo de lectura</option>
        </select>
        
        <Button variant="outline" className="gap-2">
          <Plus className="h-4 w-4" />
          Nuevo Artículo
        </Button>
      </div>

      {/* Articles List */}
      <div className="space-y-4">
        {sortedArticles.map((article) => (
          <Card key={article.id} className="hover:shadow-md transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    {article.isStarred && (
                      <Star className="h-4 w-4 text-yellow-500 fill-current" />
                    )}
                    {!article.isRead && (
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    )}
                    <Badge variant="outline">{article.source}</Badge>
                    <Badge className={getSentimentColor(article.sentiment)}>
                      {getSentimentText(article.sentiment)}
                    </Badge>
                  </div>
                  <CardTitle className="text-lg mb-2">
                    <a 
                      href={article.url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="hover:text-primary flex items-center gap-1"
                    >
                      {article.title}
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </CardTitle>
                  <CardDescription className="text-sm">
                    {article.summary}
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {/* Tags */}
                <div className="flex flex-wrap gap-1">
                  {article.tags.map((tag, index) => (
                    <Badge key={index} variant="secondary" className="text-xs">
                      <Tag className="h-3 w-3 mr-1" />
                      {tag}
                    </Badge>
                  ))}
                </div>

                {/* Article Info */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-muted-foreground">
                  <div>
                    <p className="font-medium">Categoría</p>
                    <p>{article.category}</p>
                  </div>
                  <div>
                    <p className="font-medium">Publicado</p>
                    <p>{formatDate(article.publishedDate)}</p>
                  </div>
                  <div>
                    <p className="font-medium">Guardado</p>
                    <p>{formatDate(article.savedDate)}</p>
                  </div>
                  <div>
                    <p className="font-medium">Lectura</p>
                    <p>{article.readTime} min • {article.wordCount} palabras</p>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2 pt-2">
                  <Button variant="outline" size="sm" className="gap-2">
                    <Eye className="h-4 w-4" />
                    {article.isRead ? 'Revisto' : 'Marcar leído'}
                  </Button>
                  <Button variant="outline" size="sm" className="gap-2">
                    <Star className="h-4 w-4" />
                    {article.isStarred ? 'Quitar favorito' : 'Favorito'}
                  </Button>
                  <Button variant="outline" size="sm" className="gap-2">
                    <Share2 className="h-4 w-4" />
                    Compartir
                  </Button>
                  <Button variant="outline" size="sm" className="gap-2">
                    <Download className="h-4 w-4" />
                    Exportar
                  </Button>
                  <Button variant="outline" size="sm" className="gap-2">
                    <Edit className="h-4 w-4" />
                    Editar
                  </Button>
                  <Button variant="outline" size="sm" className="gap-2">
                    <Trash2 className="h-4 w-4" />
                    Eliminar
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {sortedArticles.length === 0 && (
        <Card>
          <CardContent className="text-center py-8">
            <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No se encontraron artículos</h3>
            <p className="text-muted-foreground mb-4">
              {searchQuery 
                ? 'Intenta con otros términos de búsqueda'
                : 'Comienza guardando tu primer artículo'
              }
            </p>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Agregar Artículo
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
