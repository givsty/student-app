const routes = [
  {
    path: '/',
    component: () => import('@/layouts/MainLayout.vue'),
    children: [
      { path: 'login', name: 'login', component: () => import('@/pages/LoginPage.vue') },
      { path: '', name: 'home', meta: { requiresAuth: true }, component: () => import('@/pages/IndexPage.vue') },
      { path: 'second', component: () => import('@/pages/SecondPage.vue') },
      { path: 'contacts', component: () => import('@/pages/ContactPage.vue') },
      { path: 'students', name: 'students', meta: { requiresAuth: true }, component: () => import('@/pages/StudentsPage.vue') },
      {
        path: 'students/:id',
        name: 'student-details', meta: { requiresAuth: true },
        component: () => import('@/pages/StudentPage.vue'),
      },
      { path: 'about', component: () => import('@/pages/AboutPage.vue') },
      { path: 'books', component: () => import('@/pages/BooksPage.vue') },
    ],
  },

  // Always leave this as last one,
  // but you can also remove it
  {
    path: '/:catchAll(.*)*',
    component: () => import('@/pages/ErrorNotFound.vue'),
  }
]

export default routes
