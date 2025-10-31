<template>
  <v-main>
    <v-row>
      <v-col cols="6">
        <v-card flat>
          <v-col class="pl-14 flex-grow-1 mt-10">
        <h1 class="display-2 font-weight-bold mb-4">
          This is my pet
        </h1>
      </v-col>
      <v-col class="pl-14 pb-4">
        <p class="subtitle-1 text-grey mb-4">
            น้องๆ ที่น่ารักของพี่กระถิน
          </p>
          <v-btn color="yellow darken-2" class="mr-3" large :to="'/'">Back</v-btn>
        </v-col>
        </v-card>
      </v-col>
      <v-col cols="6">
        <v-card flat>
          <v-img src='../assets/cat.png'></v-img>
        </v-card>
      </v-col>
    </v-row>
  </v-main>
</template>

<script>
export default {
  name: "App",
};
</script>

<style scoped>
.relative-position {
  position: relative;
}
.yellow-shape {
  position: absolute;
  top: 0;
  right: 0;
  width: 100%;
  z-index: -1; /* ให้ภาพอยู่ข้างหลัง */
}
.profile-img {
  margin-top: 0px;
}
.bg-img {
  position: absolute;
  top: 0;
  right: 0;
  width: 70vw;  
  max-width: 300px;
  height: auto;
  object-fit: contain;
  z-index: 1;
}

</style>

