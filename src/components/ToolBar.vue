<template>
    <v-app-bar
      flat
      color="white"
      class="px-10 fixed-height"
    >
      <v-toolbar-title class="font-weight-bold">KT</v-toolbar-title>
      <v-spacer></v-spacer>
      <v-btn :to="'/'" text>Home</v-btn>
      <v-btn :to="'/gradecal'" text>Grade</v-btn>
      <v-btn :to="'/contract'" text>Contacts</v-btn>
    </v-app-bar>

</template>

<script>
export default {
  name: 'ToolBar',
  data: () => ({}),
};
</script>