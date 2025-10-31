<template>
  <v-main class="about-bg">
    <v-container class="mt-10">
      <v-row align="center" justify="start">
        <!-- การ์ดรวมข้อความ + รูป -->
        <v-col cols="8" offset="1">
          <v-card flat class="pa-10 d-flex align-center" color="rgba(255,255,255,0.8)">
            <v-row align="center">
              <!-- ฝั่งข้อความ -->
              <v-col cols="8">
                <h1 class="display-2 font-weight-bold mb-4 text-left">
                  About me
                </h1>
                <p class="subtitle-1 text-grey mb-6 text-left">
                  ชื่อ : นางสาวกัญญารัตน์ เสนบุญมี <br>
                  ชื่อเล่น : กระถิน, กฐิน <br>
                  มหาวิทยาลัย : เทคโนโลยีสุรนารี <br>
                  คณะ : วิศวกรรมศาสตร์ <br>
                  สาขา : วิศวกรรมคอมพิวเตอร์
                </p>
                <v-btn color="yellow darken-2" large :to="'/'">Back</v-btn>
              </v-col>

              <!-- ฝั่งรูป -->
              <v-col cols="4" class="d-flex justify-center">
                <v-img
                  src="@/assets/aboutme.jpg"
                  max-width="500"
                  max-height="500"
                  class="rounded-circle"
                  cover
                />
              </v-col>
            </v-row>
            
          </v-card>
        </v-col>
      </v-row>

      <!-- -->
<v-row justify="center" align="stretch" dense>
  <v-col
    v-for="(item, i) in cards"
    :key="i"
    cols="12"
  >
    <v-card class="pa-4" outlined>
      <v-row align="center" no-gutters>
        <!-- รูป -->
        <v-col cols="5">
          <v-img
            :src="require(`@/assets/${item.image}`)"
            height="250"
            class="rounded-lg"
            cover
          />
        </v-col>

        <!-- เนื้อหา -->
        <v-col cols="6" class="pl-6 d-flex flex-column justify-start">
          <h2 class="text-h4 font-weight-bold mb-2">
            {{ item.title }}
          </h2>
          <p class="text-h6 text-grey">
            {{ item.text }}
          </p>
        </v-col>

      </v-row>
    </v-card>
  </v-col>
</v-row>

    <!-- -->

    </v-container>
  </v-main>
</template>

<script>
export default {
data: () => ({
    cards: [
      {
        title: 'F1',
        text: 'Williams Racing',
        image: 'f1.webp',
      },
    ],
  }),
  };
</script>

<style scoped>
</style>
