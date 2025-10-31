<template>
  <div>
    <!-- แสดง Toolbar ด้านบน -->
    <ToolBar />

    <!-- ส่วนนี้จะแสดง children routes -->
    <router-view />
  </div>
</template>

<script>
import ToolBar from '@/components/ToolBar.vue'

export default {
  name: 'ToolbarWrapper',
  components: {
    ToolBar
  },
}
</script>
