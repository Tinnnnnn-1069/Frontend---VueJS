<template>
  <v-main>
    <v-row>
      <v-col cols="6">
        <v-card flat>
          <v-col class="pl-14 flex-grow-1">
        <p class="text-subtitle-1 font-weight-bold yellow--text text-uppercase mb-2 mt-5">
          Software engineer
        </p>
        <h1 class="display-2 font-weight-bold mb-4">
          Hello, I am Katin<br>
          Kanyarat Senbunmee
        </h1>
      </v-col>
      <v-col class="pl-14 pb-4">
        <p class="subtitle-1 text-grey mb-4">
          </p>
          <v-btn :to="'/about'" color="yellow darken-2" class="mr-3" large >About</v-btn>
          <v-btn :to="'/contract'" outlined large>Contract</v-btn>
        </v-col>
            <v-img
                src="../assets/cat.png"
                height="300"      
                contain       
                class="ml-4"    
              ></v-img>
        </v-card>
      </v-col>
      <v-col cols="6">
        <v-card flat>
          <v-img src='../assets/Yellow.png'></v-img>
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
  width: 70vw;   /* เดิม 50vw ลดเหลือ 30% ของความกว้างจอ */
  max-width: 300px; /* กันไม่ให้ใหญ่เกินไป */
  height: auto;
  object-fit: contain;
  z-index: 1;
}

</style>

