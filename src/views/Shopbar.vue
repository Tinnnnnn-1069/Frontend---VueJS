<template>
  <div>
    <shop-bar/>
    <router-view />
  </div>
</template>

<script>
import ShopBar from '@/components/ShopBar.vue'

export default {
  name: 'ShopbarWrapper',
  components: {
    ShopBar
  },
}
</script>
