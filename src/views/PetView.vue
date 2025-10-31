<template>
  <div>
    <pet/>
    <card-pet/>
  </div>
</template>

<script>
import Pet from '@/components/Pet.vue'
import CardPet from '@/components/CardPet.vue'

  export default {
    name: 'PetView',

    components: {
        Pet,
        CardPet
    },
  }
</script>
