import Vue from 'vue'
import VueRouter from 'vue-router'
import HomeView from '../views/HomeView.vue'
import PetView from '../views/PetView'
import AboutView from '../views/AboutView'
import ContractView from '../views/ContractView'
import HobView from '../views/HobView'
import GradeView from '../views/GradeView'
import ShopView from '../views/ShopView'
import LoginView from '../views/LoginView'
import RegisterView from '../views/RegisterView'
import UserView from '../views/UserView'
import OrderlistView from '../views/OrderlistView';
import OrderView from '../views/OrderView';
import CartlistView from '../views/CartlistView';

Vue.use(VueRouter)

const routes = [
  // {
  //   path: '/login',
  //   name: 'login',
  //   component: LoginView
  // },
  // {
  //   path: '/myhob',
  //   name: 'myhob',
  //   component: HobView
  // },
  // {
  //   path: '/about',
  //   name: 'about',
  //   component: AboutView
  // },
  // {
  //   path: '/gradecal',
  //   name: 'gradecal',
  //   component: GradeView
  // },
  // {
  //   path: '/contract',
  //   name: 'contract',
  //   component: ContractView
  // },
  // {
  //   path: '/login',
  //   name: 'login',
  //   component: LoginView
  // },
  {
    path: '',
    name: 'toolbar',
    component: ()=> import('../views/Toolbar.vue'),
    children: [
      {
        path: '/',
        name: 'home',
        component: HomeView
      },
      {
        path: '/mypet',
        name: 'mypet',
        component: PetView
      },
      {
        path: '/myhob',
        name: 'myhob',
        component: HobView
      },
      {
        path: '/about',
        name: 'about',
        component: AboutView
      },
      {
        path: '/gradecal',
        name: 'gradecal',
        component: GradeView
      },
      {
        path: '/contract',
        name: 'contract',
        component: ContractView
      }
    ]
  },

  {
    path: '',
    name: 'shopbar',
    component: ()=> import('../views/Shopbar.vue'),
    children: [
      {
        path: '/shop',
        name: 'shop',
        component: ShopView
      },
      {
        path: '/login',
        name: 'login',
        component: LoginView
      },
      {
        path: '/register',
        name: 'register',
        component: RegisterView
      },
      {
        path: '/user',
        name: 'user',
        component: UserView
      },
      {
        path: '/orderlist',
        name: 'orderlist',
        component: OrderlistView
      },
      {
        path: '/order',
        name: 'order',
        component: OrderView
      },
      {
        path: '/cartlist',
        name: 'cartlist',
        component: CartlistView
      }
    ]
  }
]

const router = new VueRouter({
  mode: 'history',
  base: process.env.BASE_URL,
  routes
})

export default router
