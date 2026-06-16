<template>
    <HeaderComponent/>
    <h1>Hello User, Welcome on Update Restarant Page</h1>
    <form class="add">
        <input type="text" name="name" placeholder="Enter Name" v-model="Restaurant.name"/>
        <input type="text" name="address" placeholder="Enter Address" v-model="Restaurant.address"/>
        <input type="text" name="contact" placeholder="Enter Contact" v-model="Restaurant.contact"/>
        <button @click.prevent="updateRestaurant">Update Restaurant</button>
    </form>
</template>

<script>
    import HeaderComponent from './Header';
    import axios from 'axios';
    export default{
        name: 'UpdateComponent',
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
            async updateRestaurant(){
                const result = await axios.put("http://localhost:3000/restaurant/"+this.Restaurant.id,
                    {
                        name:this.Restaurant.name,
                        address:this.Restaurant.address,
                        contact:this.Restaurant.contact
                    }
                );
                if(result.status == 200){
                    this.$router.push({name:"HomeComponent"});
                }
            }
        },

        async mounted(){
            let user = localStorage.getItem('user-info');
            if(!user){
                this.$router.push({name:"SignUpComponent"});
            }
            let result = await axios.get("http://localhost:3000/restaurant/" + this.$route.params.id);
            this.Restaurant = result.data;
        }
    }
</script>