import type { TreeNode } from '@/types'

export const PROJECT_TREE: TreeNode = {
  id: 'root',
  label: 'Plataforma de préstamos digitales',
  level: 'root',
  progress: 38,
  meta: 'Fintech · Q2 2026',
  expanded: true,
  children: [
    {
      id: 'sub1',
      label: 'Conversión de usuarios',
      level: 'subproblem',
      progress: 52,
      meta: '4 soluciones · 8 tickets',
      expanded: true,
      children: [
        {
          id: 'sol1',
          label: 'Optimización del checkout',
          level: 'solution',
          progress: 65,
          meta: '3 tickets',
          expanded: true,
          children: [
            {
              id: 'leaf1',
              label: 'Integrar API de pagos',
              level: 'ticket',
              progress: 65,
              meta: 'Sofía G. · En progreso',
              ticketId: 'k1',
            },
            {
              id: 'leaf2',
              label: 'Validación IBAN en formulario',
              level: 'ticket',
              progress: 0,
              meta: 'Agustín L. · To do',
              ticketId: 'k4',
            },
          ],
        },
        {
          id: 'sol2',
          label: 'Módulo de autenticación',
          level: 'solution',
          progress: 80,
          meta: '2 tickets',
          children: [
            {
              id: 'leaf3',
              label: 'Tests unitarios módulo auth',
              level: 'ticket',
              progress: 35,
              meta: 'Juan P. · En progreso',
              ticketId: 'k2',
            },
          ],
        },
      ],
    },
    {
      id: 'sub2',
      label: 'Infraestructura y deploy',
      level: 'subproblem',
      progress: 20,
      meta: '2 soluciones · 4 tickets',
      expanded: true,
      children: [
        {
          id: 'sol3',
          label: 'Entorno de QA',
          level: 'solution',
          progress: 0,
          meta: '2 tickets · IA generó',
          expanded: true,
          children: [
            {
              id: 'leaf4',
              label: 'Setup entorno staging',
              level: 'ticket',
              progress: 0,
              meta: 'Juan P. · Miércoles',
              ticketId: 'ticket-1',
            },
            {
              id: 'leaf5',
              label: 'Solicitar acceso a producción',
              level: 'ticket',
              progress: 0,
              meta: 'Martina R. · Hoy',
              ticketId: 'ticket-2',
            },
          ],
        },
        {
          id: 'sol4',
          label: 'CI/CD Pipeline',
          level: 'solution',
          progress: 100,
          meta: '1 ticket · Completado',
          children: [
            {
              id: 'leaf6',
              label: 'Setup CI/CD pipeline',
              level: 'ticket',
              progress: 100,
              meta: 'Juan P. · Completado',
              ticketId: 'k6',
            },
          ],
        },
      ],
    },
  ],
}
