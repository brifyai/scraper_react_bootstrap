// ========================================
// HIGHLIGHTS CONTROLLER (Simplificado para Supabase)
// ========================================

const { supabase } = require('../config/database');
const cacheService = require('../utils/cacheService');

/**
 * Obtiene noticias destacadas para mostrar en el frontend
 * GET /api/highlights
 */
async function getHighlights(req, res) {
  try {
    const userId = req.user.id;
    
    // En modo demo, retornar datos vacíos
    if (process.env.DEMO_MODE === 'true') {
      return res.json({
        success: true,
        data: {
          hasContent: false,
          message: 'Modo demo activado - no hay datos disponibles',
          sections: []
        }
      });
    }

    // Obtener dominios seleccionados por el usuario
    const userSelectionsResult = await supabase
      .from('user_url_selections')
      .select(`
        id,
        public_url:public_urls(
          domain,
          is_active
        )
      `)
      .eq('user_id', userId);

    if (userSelectionsResult.error) {
      console.error('Error obteniendo selecciones:', userSelectionsResult.error);
      return res.status(500).json({
        success: false,
        error: 'Error obteniendo selecciones de usuario'
      });
    }

    const userSelections = userSelectionsResult.data || [];
    const selectedDomains = userSelections
      .filter(s => s.public_url && s.public_url.is_active)
      .map(s => s.public_url.domain);

    // Si no tiene dominios seleccionados, retornar vacío
    if (selectedDomains.length === 0) {
      return res.json({
        success: true,
        data: {
          hasContent: false,
          message: 'No tienes fuentes de noticias seleccionadas',
          sections: []
        }
      });
    }

    // Obtener últimas noticias
    const last24Hours = new Date();
    last24Hours.setHours(last24Hours.getHours() - 24);

    const latestNewsResult = await supabase
      .from('scraping_results')
      .select(`
        id,
        title,
        summary,
        category,
        domain,
        scraped_at,
        content_length
      `)
      .eq('success', true)
      .in('domain', selectedDomains)
      .gte('scraped_at', last24Hours.toISOString())
      .order('scraped_at', { ascending: false })
      .limit(6);

    if (latestNewsResult.error) {
      console.error('Error obteniendo noticias:', latestNewsResult.error);
    }

    const latestNews = latestNewsResult.data || [];

    // Formatear respuesta
    const sections = [];

    if (latestNews.length > 0) {
      sections.push({
        id: 'latest',
        title: '🔥 Últimas Noticias',
        subtitle: 'Publicadas en las últimas 24 horas',
        icon: '🔥',
        color: '#dc2626',
        news: latestNews
      });
    }

    res.json({
      success: true,
      data: {
        hasContent: sections.length > 0,
        totalSections: sections.length,
        sections,
        generatedAt: new Date().toISOString()
      }
    });

  } catch (error) {
    console.error('Error obteniendo highlights:', error);
    res.status(500).json({
      success: false,
      error: 'Error interno del servidor',
      message: error.message
    });
  }
}

/**
 * Obtiene estadísticas rápidas para el dashboard
 * GET /api/highlights/stats
 */
async function getQuickStats(req, res) {
  try {
    const userId = req.user.id;

    // En modo demo, retornar datos mock
    if (process.env.DEMO_MODE === 'true') {
      return res.json({
        success: true,
        data: {
          total: 0,
          today: 0,
          thisWeek: 0,
          categories: 0,
          message: 'Modo demo - sin datos reales'
        }
      });
    }

    // Obtener dominios seleccionados
    const userSelectionsResult = await supabase
      .from('user_url_selections')
      .select(`
        id,
        public_url:public_urls(
          domain,
          is_active
        )
      `)
      .eq('user_id', userId);

    if (userSelectionsResult.error) {
      console.error('Error obteniendo selecciones:', userSelectionsResult.error);
      return res.status(500).json({
        success: false,
        error: 'Error obteniendo selecciones de usuario'
      });
    }

    const userSelections = userSelectionsResult.data || [];
    const selectedDomains = userSelections
      .filter(s => s.public_url && s.public_url.is_active)
      .map(s => s.public_url.domain);

    if (selectedDomains.length === 0) {
      return res.json({
        success: true,
        data: {
          total: 0,
          today: 0,
          thisWeek: 0,
          categories: 0
        }
      });
    }

    // Obtener estadísticas
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const thisWeek = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);

    try {
      // Estadísticas totales
      const totalResult = await supabase
        .from('scraping_results')
        .select('id', { count: 'exact', head: true })
        .eq('success', true)
        .in('domain', selectedDomains);

      // Estadísticas de hoy
      const todayResult = await supabase
        .from('scraping_results')
        .select('id', { count: 'exact', head: true })
        .eq('success', true)
        .in('domain', selectedDomains)
        .gte('scraped_at', today.toISOString());

      // Estadísticas de la semana
      const weekResult = await supabase
        .from('scraping_results')
        .select('id', { count: 'exact', head: true })
        .eq('success', true)
        .in('domain', selectedDomains)
        .gte('scraped_at', thisWeek.toISOString());

      // Categorías
      const categoriesResult = await supabase
        .from('scraping_results')
        .select('category')
        .eq('success', true)
        .in('domain', selectedDomains)
        .not('category', 'is', null)
        .limit(100); // Limitar para evitar sobrecarga

      const total = totalResult.count || 0;
      const todayCount = todayResult.count || 0;
      const weekCount = weekResult.count || 0;
      const categories = categoriesResult.data || [];

      // Contar categorías únicas
      const uniqueCategories = new Set(
        categories.map(c => c.category).filter(c => c)
      );

      res.json({
        success: true,
        data: {
          total,
          today: todayCount,
          thisWeek: weekCount,
          categories: uniqueCategories.size
        }
      });

    } catch (dbError) {
      console.error('Error consultando estadísticas:', dbError);
      
      // En caso de error de base de datos, retornar datos por defecto
      res.json({
        success: true,
        data: {
          total: 0,
          today: 0,
          thisWeek: 0,
          categories: 0,
          error: 'Base de datos no disponible'
        }
      });
    }

  } catch (error) {
    console.error('Error obteniendo estadísticas rápidas:', error);
    res.status(500).json({
      success: false,
      error: 'Error interno del servidor',
      message: error.message
    });
  }
}

module.exports = {
  getHighlights,
  getQuickStats
};
