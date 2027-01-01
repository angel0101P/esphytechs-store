// ============================================================================
// Configuración global de Esphytechs Store
// ============================================================================

export const STORE_CONFIG = {
  brandName: 'Esphytechs Store',
  companyName: 'Esphytechs',
  logoUrl: '/images/esphytechs.jpeg',
  email: 'esphytechs@gmail.com',
  whatsappUrl:
    'https://wa.me/584120000000?text=Hola%20Esphytechs%2C%20necesito%20soporte%20con%20una%20aplicaci%C3%B3n%20de%20Esphytechs%20Store.',
} as const;

// Constantes configurables para el repositorio de GitHub Releases de GymManager
export const GYMMANAGER_GITHUB_OWNER = 'angel0101P';
export const GYMMANAGER_GITHUB_REPO = 'gymmanager';

// ============================================================================
// Tipos del catálogo
// ============================================================================

export type PlatformId = 'windows' | 'android' | 'macos' | 'linux';
export type AppStatus = 'available' | 'coming_soon';

export interface PlatformTag {
  id: PlatformId;
  label: string;
  available: boolean;
  note?: string;
}

export interface AppScreenshot {
  src: string;
  alt: string;
  caption: string;
}

export type FeatureIconName =
  | 'users'
  | 'wallet'
  | 'shield'
  | 'barChart'
  | 'clock'
  | 'wifiOff';

export interface AppFeature {
  title: string;
  description: string;
  icon: FeatureIconName;
}

export interface ReleaseFallback {
  version: string;
  sizeFormatted: string;
  downloadUrl: string;
  fileName: string;
  publishedAt: string;
  notes: string;
}

export interface StoreApp {
  id: string;
  slug: string;
  name: string;
  developer: string;
  category: string;
  status: AppStatus;
  iconUrl: string;
  tagline: string;
  description: string;
  featured: boolean;
  platforms: PlatformTag[];
  github?: {
    owner: string;
    repo: string;
  };
  fallbackRelease: ReleaseFallback;
  screenshots: AppScreenshot[];
  features: AppFeature[];
  requirements: {
    os: string;
    architecture: string;
    storage: string;
  };
}

// ============================================================================
// Catálogo de aplicaciones
// Agrega nuevos objetos a este arreglo para publicar más software en la tienda.
// ============================================================================

export const STORE_APPS: StoreApp[] = [
  {
    id: 'gymmanager',
    slug: 'gymmanager',
    name: 'GymManager',
    developer: 'Esphytechs',
    category: 'Productividad',
    status: 'available',
    iconUrl: '/images/icon-gymmanager.jpeg',
    tagline:
      'Gestión integral para gimnasios, POS bimoneda, control de membresías y licencias.',
    description:
      'GymManager centraliza toda la operación diaria de tu gimnasio en una aplicación de escritorio rápida, moderna y confiable. Controla membresías activas y vencidas, cobra en USD y moneda local con punto de venta integrado, administra el acceso de clientes y mantén tu negocio protegido con gestión de licencias.',
    featured: true,
    platforms: [
      {
        id: 'windows',
        label: 'Windows',
        available: true,
      },
    ],
    github: {
      owner: GYMMANAGER_GITHUB_OWNER,
      repo: GYMMANAGER_GITHUB_REPO,
    },
    fallbackRelease: {
      version: 'v1.0.9',
      sizeFormatted: '68.4 MB',
      downloadUrl: `https://github.com/${GYMMANAGER_GITHUB_OWNER}/${GYMMANAGER_GITHUB_REPO}/releases/latest`,
      fileName: 'GymManager-Windows.zip',
      publishedAt: '2026-12-18T14:00:00Z',
      notes: [
        '### Mejoras en el POS bimoneda',
        '- Cálculo automático de tasa del día con soporte para pagos mixtos (USD + moneda local).',
        '- Nuevo recibo compacto optimizado para impresoras térmicas de 58mm y 80mm.',
        '',
        '### Control de membresías y licencias',
        '- Alertas visuales inmediatas al registrar asistencia de membresías por vencer.',
        '- Validación optimizada de licencias offline con sincronización en segundo plano.',
        '',
        '### Correcciones',
        '- Mejorado el tiempo de inicio en equipos Windows 10 y Windows 11.',
      ].join('\n'),
    },
    screenshots: [
      {
        src: '/screenshots/home.PNG',
        alt: 'Panel principal y resumen diario',
        caption: 'Panel principal y resumen diario',
      },
      {
        src: '/screenshots/POS_membresia.PNG',
        alt: 'Punto de venta (POS) y cobro de membresías',
        caption: 'Punto de venta (POS) y cobro de membresías',
      },
      {
        src: '/screenshots/control_membresia.PNG',
        alt: 'Control y estado de membresías',
        caption: 'Control y estado de membresías',
      },
      {
        src: '/screenshots/inventario_De_productos.PNG',
        alt: 'Inventario de productos y stock',
        caption: 'Inventario de productos y stock',
      },
      {
        src: '/screenshots/Datos_de_usuarios.PNG',
        alt: 'Ficha de usuario y carnet con código QR',
        caption: 'Ficha de usuario y carnet con código QR',
      },
    ],
    features: [
      {
        title: 'POS Bimoneda Integrado',
        description:
          'Registra ventas de planes, suplementos y productos aceptando pagos en dólares, moneda local o combinados con cierre de caja automático.',
        icon: 'wallet',
      },
      {
        title: 'Control de Membresías',
        description:
          'Gestiona altas, renovaciones, congelamientos y vencimientos con historial completo por atleta y alertas en recepción.',
        icon: 'users',
      },
      {
        title: 'Sistema de Licencias Seguro',
        description:
          'Activación controlada por equipo, protección de sesiones y permisos diferenciados para administradores y recepcionistas.',
        icon: 'shield',
      },
      {
        title: 'Reportes y Estadísticas',
        description:
          'Visualiza ingresos diarios, retención de miembros, horas pico de asistencia y productos más vendidos en un vistazo.',
        icon: 'barChart',
      },
      {
        title: 'Check-in Instantáneo',
        description:
          'Valida el estado de cada cliente en segundos por cédula, nombre o código para agilizar el ingreso en horas de alta demanda.',
        icon: 'clock',
      },
      {
        title: 'Rendimiento Nativo',
        description:
          'Diseñado para operar de forma fluida en recepción sin depender de una conexión constante a internet.',
        icon: 'wifiOff',
      },
    ],
    requirements: {
      os: 'Windows 10 / 11',
      architecture: '64-bit (x64)',
      storage: '200 MB disponibles',
    },
  },
  {
    id: 'gymmanager-android',
    slug: 'gymmanager-android',
    name: 'GymManager Android',
    developer: 'Esphytechs',
    category: 'Productividad',
    status: 'coming_soon',
    iconUrl: '/images/icon-gymmanager.jpeg',
    tagline:
      'Versión móvil para gestionar tu gimnasio desde cualquier lugar.',
    description:
      'Consulta métricas en tiempo real, verifica membresías activas y supervisa el movimiento diario de tu gimnasio directamente desde tu teléfono Android.',
    featured: false,
    platforms: [
      {
        id: 'android',
        label: 'Android',
        available: false,
        note: 'Próximamente',
      },
    ],
    fallbackRelease: {
      version: 'Próximamente',
      sizeFormatted: 'Por anunciar',
      downloadUrl: STORE_CONFIG.whatsappUrl,
      fileName: 'GymManager.apk',
      publishedAt: '',
      notes: 'Próximamente disponible para dispositivos Android.',
    },
    screenshots: [],
    features: [],
    requirements: {
      os: 'Android 10 o superior',
      architecture: 'ARM64',
      storage: '80 MB disponibles',
    },
  },
];
