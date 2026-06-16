import HomeComponent from "./components/Home.vue";
import SignUpComponent from "./components/SignUp.vue";
import LoginComponent from "./components/Login.vue";
import AddComponent from "./components/Add.vue";
import UpdateComponent from './components/Update.vue';
import {createRouter, createWebHistory} from "vue-router";

const routes = [
    {
        name: "HomeComponent",
        component: HomeComponent,
        path: "/"
    },
    {
        name: "SignUpComponent",
        component: SignUpComponent,
        path: "/sign-up"
    },
    {
        name: "LoginComponent",
        component: LoginComponent,
        path: "/login"
    },
    {
        name: "AddComponent",
        component: AddComponent,
        path: "/add"
    },
    {
        name: "UpdateComponent",
        component: UpdateComponent,
        path: "/update/:id"
    }
];

const router = createRouter({
    history: createWebHistory(),
    routes
});

export default router;
