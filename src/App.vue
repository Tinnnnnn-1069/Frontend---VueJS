<!--
<template>
  <v-app>
    <v-main>
      <router-view />
    </v-main>
  </v-app>
</template>

<script>
export default {
  name: 'App',
  data: () => ({}),
};
</script>

<style scoped>

.fixed-height {
  height: 60px !important;   /* กำหนดความสูงตายตัว */
  min-height: 60px !important;
  max-height: 60px !important;
}

</style>

-->
<template>
  <v-app>
    <!-- <v-app-bar
      flat
      color="white"
      class="px-10 fixed-height"
    >
      <v-toolbar-title class="font-weight-bold">KT</v-toolbar-title>
      <v-spacer></v-spacer>
      <v-btn :to="'/gradecal'" text>Grade</v-btn>
      <v-btn :to="'/contract'" text>Contacts</v-btn>
    </v-app-bar> -->

    <v-main>
      <router-view />
    </v-main>
  </v-app>
</template>

<script>
export default {
  name: 'App',
  data: () => ({}),
};
</script>

<style scoped>

.fixed-height {
  height: 60px !important;   /* กำหนดความสูงตายตัว */
  min-height: 60px !important;
  max-height: 60px !important;
}

</style>

