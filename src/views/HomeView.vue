<template>
  <div>
    <hello-world />
    <card-img/>
  </div>
</template>

<script>
import CardImg from '@/components/CardProfile.vue'
import HelloWorld from '../components/HelloWorld'

  export default {
    name: 'Home',

    components: {
      HelloWorld,
        CardImg
    },
  }
</script>
