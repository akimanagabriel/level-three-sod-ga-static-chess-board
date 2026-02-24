import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import Home from './components/home.vue'
import { createRouter, createWebHistory } from 'vue-router'
import Gameboard from './components/Gameboard.vue'
import Classes from './components/Classes.vue'
import Classdetail from './components/Classdetail.vue'

const route = createRouter({
    history: createWebHistory(),
    routes: [
        {
            path: "/home",
            component: Home
        },
        {
            path: "/gameboard",
            component: Gameboard
        }, {
            path: "/class",
            component: Classes
        }, {
            path: "/class/:trade",
            component: Classdetail
        }, {
            path: "/user",
            component: () => import("./components/User.vue"),
            children: [
                {
                    path: "profile",
                    component: () => import("./components/Profile.vue"),
                }
            ]
        }
    ]
})

createApp(App).use(route).mount('#app')
