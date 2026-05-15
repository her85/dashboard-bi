import { createRouter, createWebHistory } from "vue-router";

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      redirect: '/dashboard',
    },
    {
      path: "/dashboard",
      name: "dashboard",
      component: () => import("../views/DashboardView.vue"),
    },
    {
      path: "/template",
      name: "template",
      component: () => import("../views/_TemplateView.vue"),
    },
    {
      path: "/client",
      name: "client",
      component: () => import("../views/ClientView.vue"),
    },
    {
      path: "/polizas",
      name: "polizas",
      component: () => import("../views/PolizasView.vue"),
    },
    {
      path: "/siniestros",
      name: "siniestros",
      component: () => import("../views/SiniestrosView.vue"),
    },
    {
      path: "/peritaciones",
      name: "peritaciones",
      component: () => import("../views/PeritacionesView.vue"),
    },
    {
      path: "/configuracion",
      name: "configuracion",
      component: () => import("../views/ConfiguracionView.vue"),
    },
    {
      path: "/usuarios",
      name: "usuarios",
      component: () => import("../views/UsuariosView.vue"),
    },
    {
      path: "/reportes",
      name: "reportes",
      component: () => import("../views/ReportesView.vue"),
    },
    {
      path: "/pagos",
      name: "pagos",
      component: () => import("../views/PagosView.vue"),
    },
    {
      path: "/documentos",
      name: "documentos",
      component: () => import("../views/DocumentosView.vue"),
    },
    {
      path: "/productos",
      name: "productos",
      component: () => import("../views/ProductosView.vue"),
    },
    {
      path: "/notificaciones",
      name: "notificaciones",
      component: () => import("../views/NotificacionesView.vue"),
    },
    {
      path: "/auditoria",
      name: "auditoria",
      component: () => import("../views/AuditoriaView.vue"),
    },
    {
      path: "/calendario",
      name: "calendario",
      component: () => import("../views/CalendarioView.vue"),
    },
    {
      path: "/:catchAll(.*)",
      name: "not-found",
      component: () => import("../views/NotFoundView.vue"),
    }
  ],
});

export default router;
