'use client';

import { useState } from 'react';
import { useAuthStore } from '@/stores/auth.store';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  Search, 
  Plus, 
  Building, 
  Users, 
  Calendar,
  MapPin,
  Phone,
  Globe,
  Edit,
  Trash2
} from 'lucide-react';
import Link from 'next/link';

export default function EntitiesPage() {
  const { user } = useAuthStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [entities] = useState([
    {
      id: 1,
      name: 'Empresa Ejemplo S.A.',
      type: 'empresa',
      sector: 'Tecnología',
      location: 'Santiago, Chile',
      website: 'https://ejemplo.com',
      phone: '+56 2 2345 6789',
      lastMention: '2024-03-15',
      mentions: 25
    },
    {
      id: 2,
      name: 'Organización Ambiental',
      type: 'ong',
      sector: 'Medio Ambiente',
      location: 'Valparaíso, Chile',
      website: 'https://ongambiental.cl',
      phone: '+56 32 2345 678',
      lastMention: '2024-03-12',
      mentions: 18
    }
  ]);

  const filteredEntities = entities.filter(entity =>
    entity.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    entity.sector.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getEntityIcon = (type: string) => {
    switch (type) {
      case 'empresa':
        return <Building className="h-5 w-5" />;
      case 'ong':
        return <Users className="h-5 w-5" />;
      default:
        return <Building className="h-5 w-5" />;
    }
  };

  const getEntityColor = (type: string) => {
    switch (type) {
      case 'empresa':
        return 'bg-blue-100 text-blue-800';
      case 'ong':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Entidades</h1>
        <p className="text-muted-foreground">
          Gestiona y monitorea entidades mencionadas en las noticias
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Entidades</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{entities.length}</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Empresas</CardTitle>
            <Building className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {entities.filter(e => e.type === 'empresa').length}
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Organizaciones</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {entities.filter(e => e.type === 'ong').length}
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Menciones</CardTitle>
            <Globe className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {entities.reduce((sum, e) => sum + e.mentions, 0)}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Actions */}
      <div className="flex justify-between items-center">
        <div className="relative w-64">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Buscar entidades..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Nueva Entidad
        </Button>
      </div>

      {/* Entities List */}
      <div className="grid gap-4">
        {filteredEntities.map((entity) => (
          <Card key={entity.id} className="hover:shadow-md transition-shadow">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-muted">
                    {getEntityIcon(entity.type)}
                  </div>
                  <div>
                    <CardTitle className="text-lg">{entity.name}</CardTitle>
                    <CardDescription>{entity.sector}</CardDescription>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge className={getEntityColor(entity.type)}>
                    {entity.type}
                  </Badge>
                  <Badge variant="outline">
                    {entity.mentions} menciones
                  </Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  {entity.location}
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4" />
                  {entity.phone}
                </div>
                <div className="flex items-center gap-2">
                  <Globe className="h-4 w-4" />
                  {entity.website}
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  Última: {entity.lastMention}
                </div>
              </div>
              <div className="flex gap-2 mt-4">
                <Button variant="outline" size="sm" className="gap-2">
                  <Edit className="h-4 w-4" />
                  Editar
                </Button>
                <Button variant="outline" size="sm" className="gap-2">
                  <Trash2 className="h-4 w-4" />
                  Eliminar
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredEntities.length === 0 && (
        <Card>
          <CardContent className="text-center py-8">
            <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No se encontraron entidades</h3>
            <p className="text-muted-foreground mb-4">
              {searchQuery 
                ? 'Intenta con otros términos de búsqueda'
                : 'Comienza agregando tu primera entidad'
              }
            </p>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Agregar Entidad
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
