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
  Bot, 
  FileText, 
  Brain,
  Zap,
  Clock,
  Filter,
  History,
  Sparkles,
  Target,
  Lightbulb,
  Download,
  Share2,
  Play,
  Pause
} from 'lucide-react';

export default function AiSearchPage() {
  const { user } = useAuthStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [searchHistory] = useState([
    { query: 'inversión tecnología verde Chile', date: '2024-03-15', results: 12 },
    { query: 'crisis hídrica medidas gobierno', date: '2024-03-14', results: 8 },
    { query: 'startups financiamiento 2024', date: '2024-03-13', results: 15 }
  ]);

  const mockResults = [
    {
      id: 1,
      title: 'Nueva planta de energía solar en el norte de Chile',
      summary: 'El proyecto de $500 millones planea generar 200MW de energía limpia...',
      relevance: 95,
      source: 'La Tercera',
      date: '2024-03-15',
      entities: ['Ministerio de Energía', 'SQM', 'Región de Antofagasta'],
      sentiment: 'positive',
      tags: ['energía solar', 'inversión', 'norte de Chile']
    },
    {
      id: 2,
      title: 'Gobierno anuncia plan de eficiencia energética para empresas',
      summary: 'Las nuevas medidas incluyen incentivos fiscales para tecnologías limpias...',
      relevance: 88,
      source: 'El Mercurio',
      date: '2024-03-15',
      entities: ['Ministerio de Economía', 'CORFO', 'SERCOTEC'],
      sentiment: 'neutral',
      tags: ['eficiencia energética', 'empresas', 'incentivos']
    }
  ];

  const handleSearch = async () => {
    if (!searchQuery.trim()) return;
    
    setIsSearching(true);
    // Simular búsqueda IA
    setTimeout(() => {
      setSearchResults(mockResults);
      setIsSearching(false);
    }, 2000);
  };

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

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('es-CL', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Búsqueda IA</h1>
        <p className="text-muted-foreground">
          Encuentra información relevante usando inteligencia artificial avanzada
        </p>
      </div>

      {/* AI Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Búsquedas Hoy</CardTitle>
            <Search className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">8</div>
            <p className="text-xs text-muted-foreground">
              +2 desde ayer
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tokens IA Usados</CardTitle>
            <Bot className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2,450</div>
            <p className="text-xs text-muted-foreground">
              1.2% del límite diario
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Precisión IA</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">94%</div>
            <p className="text-xs text-muted-foreground">
              Relevancia promedio
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tiempo Respuesta</CardTitle>
            <Zap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1.8s</div>
            <p className="text-xs text-muted-foreground">
              Promedio de consulta
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Search Interface */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="h-5 w-5" />
            Búsqueda Inteligente
          </CardTitle>
          <CardDescription>
            Utiliza lenguaje natural para realizar búsquedas complejas
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <div className="flex-1">
              <Textarea
                placeholder="Ejemplo: Encuentra noticias sobre inversiones en tecnología verde en Chile de los últimos 3 meses, con sentiment positivo y de fuentes confiables..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                rows={3}
                className="resize-none"
              />
            </div>
            <Button 
              onClick={handleSearch}
              disabled={isSearching || !searchQuery.trim()}
              className="px-6"
            >
              {isSearching ? (
                <>
                  <Pause className="h-4 w-4 mr-2" />
                  Buscando...
                </>
              ) : (
                <>
                  <Play className="h-4 w-4 mr-2" />
                  Buscar
                </>
              )}
            </Button>
          </div>
          
          <div className="flex flex-wrap gap-2">
            <Badge variant="outline" className="cursor-pointer hover:bg-muted">
              🌍 Geolocalización
            </Badge>
            <Badge variant="outline" className="cursor-pointer hover:bg-muted">
              📅 Rango de fechas
            </Badge>
            <Badge variant="outline" className="cursor-pointer hover:bg-muted">
              🏢 Tipo de entidad
            </Badge>
            <Badge variant="outline" className="cursor-pointer hover:bg-muted">
              💭 Sentiment
            </Badge>
            <Badge variant="outline" className="cursor-pointer hover:bg-muted">
              📊 Filtros avanzados
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Search Results */}
      {searchResults.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Resultados de IA</h2>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="gap-2">
                <Download className="h-4 w-4" />
                Exportar
              </Button>
              <Button variant="outline" size="sm" className="gap-2">
                <Share2 className="h-4 w-4" />
                Compartir
              </Button>
            </div>
          </div>

          {searchResults.map((result: any) => (
            <Card key={result.id} className="hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge className={getSentimentColor(result.sentiment)}>
                        {result.sentiment}
                      </Badge>
                      <Badge variant="outline">
                        {result.relevance}% relevancia
                      </Badge>
                      <Badge variant="outline">{result.source}</Badge>
                    </div>
                    <CardTitle className="text-lg mb-2">{result.title}</CardTitle>
                    <CardDescription>{result.summary}</CardDescription>
                  </div>
                  <div className="text-right text-sm text-muted-foreground">
                    <p>{formatDate(result.date)}</p>
                    <div className="flex items-center gap-1 mt-1">
                      <Sparkles className="h-3 w-3" />
                      <span>IA</span>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {/* Entities */}
                  <div>
                    <p className="text-sm font-medium mb-1">Entidades detectadas:</p>
                    <div className="flex flex-wrap gap-1">
                      {result.entities.map((entity: string, index: number) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {entity}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Tags */}
                  <div>
                    <p className="text-sm font-medium mb-1">Tags inteligentes:</p>
                    <div className="flex flex-wrap gap-1">
                      {result.tags.map((tag: string, index: number) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2 pt-2">
                    <Button variant="outline" size="sm" className="gap-2">
                      <FileText className="h-4 w-4" />
                      Ver artículo completo
                    </Button>
                    <Button variant="outline" size="sm" className="gap-2">
                      <Brain className="h-4 w-4" />
                      Analizar más
                    </Button>
                    <Button variant="outline" size="sm" className="gap-2">
                      <Lightbulb className="h-4 w-4" />
                      Búsquedas relacionadas
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Search History and Tips */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Search History */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <History className="h-5 w-5" />
              Historial de Búsquedas
            </CardTitle>
            <CardDescription>
              Tus búsquedas anteriores más utilizadas
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {searchHistory.map((item, index) => (
                <div key={index} className="flex items-center justify-between p-3 rounded-lg border hover:bg-muted cursor-pointer">
                  <div>
                    <p className="font-medium text-sm">{item.query}</p>
                    <p className="text-xs text-muted-foreground">{item.date}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium">{item.results} resultados</p>
                    <Button variant="ghost" size="sm" className="h-6 px-2">
                      <Search className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* AI Search Tips */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Lightbulb className="h-5 w-5" />
              Consejos de Búsqueda IA
            </CardTitle>
            <CardDescription>
              Optimiza tus consultas para mejores resultados
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 text-sm">
              <div className="p-3 rounded-lg bg-muted">
                <p className="font-medium mb-1">💬 Usa lenguaje natural</p>
                <p className="text-muted-foreground">
                  "Noticias sobre inversión en tecnología en Chile"
                </p>
              </div>
              <div className="p-3 rounded-lg bg-muted">
                <p className="font-medium mb-1">📅 Especifica fechas</p>
                <p className="text-muted-foreground">
                  "De los últimos 3 meses" o "en 2024"
                </p>
              </div>
              <div className="p-3 rounded-lg bg-muted">
                <p className="font-medium mb-1">🏢 Menciona entidades</p>
                <p className="text-muted-foreground">
                  "Empresas tecnológicas" o "gobierno chileno"
                </p>
              </div>
              <div className="p-3 rounded-lg bg-muted">
                <p className="font-medium mb-1">💭 Filtra sentiment</p>
                <p className="text-muted-foreground">
                  "con sentiment positivo" o "opiniones neutrales"
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
