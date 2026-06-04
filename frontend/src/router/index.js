import { createRouter, createWebHistory } from 'vue-router';
import { authStore, initAuth } from '../stores/authStore';
import LoginView from '../views/LoginView.vue';
import DashboardView from '../views/DashboardView.vue';
import CourseListView from '../views/CourseListView.vue';
import CourseFormView from '../views/CourseFormView.vue';
import CourseDetailView from '../views/CourseDetailView.vue';
import StudentListView from '../views/StudentListView.vue';
import GradeItemView from '../views/GradeItemView.vue';
import GradeInputView from '../views/GradeInputView.vue';
import GradeTableView from '../views/GradeTableView.vue';

const routes = [
  { path: '/login', name: 'login', component: LoginView, meta: { guest: true } },
  { path: '/', name: 'dashboard', component: DashboardView, meta: { requiresAuth: true } },
  { path: '/courses', name: 'courses', component: CourseListView, meta: { requiresAuth: true } },
  { path: '/courses/new', name: 'course-new', component: CourseFormView, meta: { requiresAuth: true } },
  { path: '/courses/:id/edit', name: 'course-edit', component: CourseFormView, meta: { requiresAuth: true } },
  { path: '/courses/:id', name: 'course-detail', component: CourseDetailView, meta: { requiresAuth: true } },
  { path: '/courses/:id/students', name: 'students', component: StudentListView, meta: { requiresAuth: true } },
  { path: '/courses/:id/grade-items', name: 'grade-items', component: GradeItemView, meta: { requiresAuth: true } },
  { path: '/courses/:id/grades', name: 'grade-input', component: GradeInputView, meta: { requiresAuth: true } },
  { path: '/courses/:id/summary', name: 'grade-table', component: GradeTableView, meta: { requiresAuth: true } }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

let authReady;

router.beforeEach(async (to) => {
  authReady ||= initAuth();
  await authReady;

  if (to.meta.requiresAuth && !authStore.user) {
    return { name: 'login' };
  }

  if (to.meta.guest && authStore.user) {
    return { name: 'dashboard' };
  }
});

export default router;
