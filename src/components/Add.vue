<template>
    <HeaderComponent/>
    <h1>Hello User, Welcome on Add Restaurant Page</h1>
    <form class="add">
        <input type="text" name="name" placeholder="Enter Name" v-model="Restaurant.name"/>
        <input type="text" name="address" placeholder="Enter Address" v-model="Restaurant.address"/>
        <input type="text" name="contact" placeholder="Enter Contact" v-model="Restaurant.contact"/>
        <button @click.prevent="addRestaurant">Add New Restaurant</button>
    </form>
</template>

<script>
    import HeaderComponent from './Header';
    import axios from 'axios';
    export default{
        name: 'AddComponent',
        components:{
            HeaderComponent
        },

        data(){
            return{
                Restaurant :{
                    name:'',
                    address:'',
                    contact:''
                }
            }
        },

        methods:{
            async addRestaurant(){
                console.warn(this.Restaurant);
                const result = await axios.post("http://localhost:3000/restaurant",
                    {
                        name:this.Restaurant.name,
                        address:this.Restaurant.address,
                        contact:this.Restaurant.contact
                    }
                );

                console.log("status : " + result.status);
                if(result.status == 201){
                    this.$router.push({name:"HomeComponent"});
                }
                console.warn("result", result);
            }
        },

        mounted(){
            let user = localStorage.getItem('user-info');
            if(!user){
                this.$router.push({name:"SignUpComponent"});
            }
        }
    }
</script>