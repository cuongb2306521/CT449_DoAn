import { createWebHistory, createRouter } from "vue-router";

const routes = [
  {
    path: "/",
    name: "home",
    component: () => import("@/views/Sach.vue"),
  },

  {
    path: "/docgia",
    name: "docgia",
    component: () => import("@/views/Readers.vue"),
  },

  {
    path: "/docgiaAdd",
    name: "docgiaAdd",
    component: () => import("@/views/NewReader.vue"),
  },

  {
  path: "/docgia/:id/edit",
  name: "docgia.edit",
  component: () => import("@/views/EditReader.vue"),
  props: true,
},

  {
    path: "/sach/muon/:id",
    name: "docgiamuonsach",
    component: () => import("@/views/SachBorrow.vue"),
  },

  {
    path: "/sach",
    name: "sach",
    component: () => import("@/views/Sach.vue"),
  },

  {
    path: "/sachAdd",
    name: "sachAdd",
    component: () => import("@/views/sachAdd.vue"),
  },

  {
    path: "/register",
    name: "register",
    component: () => import("@/views/Register.vue"),
  },

   {
    path: "/login",
    name: "login",
    component: () => import("@/views/Login.vue"),
  },

  {
    path: "/sach/:id",
    name: "sach.view",
    component: () => import("@/views/SachView.vue"),
    props: true, // Truyền các biến trong $route.params vào làm props
  },

  {
    path: "/:pathMatch(.*)*",
    name: "notfound",
    component: () => import("@/views/NotFound.vue"),
  },
];
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});
export default router;
