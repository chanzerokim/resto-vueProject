<template>
    <HeaderComponent/>
    <h1>Hello User, Welcome on Home Page</h1>
    <table border="1">
        <thead>
            <tr>
                <th>Id</th>
                <th>Name</th>
                <th>Contect</th>
                <th>Address</th>
                <th>Actions</th>
            </tr>
        </thead>
        <tbody>
            <tr v-for="item in restaurant" :key="item.id">
                <td>{{ item.id }}</td>
                <td>{{ item.name }}</td>
                <td>{{ item.contect }}</td>
                <td>{{ item.address }}</td>
                <td>
                    <router-link :to="`/update/${item.id}`">Update</router-link>
                    <button v-on:click="deleteRestaurant(item.id)">Delete</button>
                </td>
            </tr>
        </tbody>
    </table>
</template>

<script>
    import HeaderComponent from './Header';
    import axios from 'axios';
    export default{
        name: 'HomeComponent',
        data(){
            return{
                name:'',
                restaurant:[]
            }
        },
        components:{
            HeaderComponent
        },

        methods:{
            async deleteRestaurant(id){
                console.warn(id);
                let result = await axios.delete('http://localhost:3000/restaurant/' + id);
                console.warn(result);
                if(result.status == 200){
                    this.loadData();
                }
            },

            async loadData(){
                let user = localStorage.getItem('user-info');
                if(!user){
                    this.$router.push({name:"SignUpComponent"});
                }

                let result = await axios.get('http://localhost:3000/restaurant');
                console.warn(result);
                this.restaurant = result.data;
            }
        },

        mounted(){
            this.loadData();
        }
    }
</script>

<style>
    td{
        width: 160px;
        height: 40px;
    }
</style>