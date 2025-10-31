<template>
  <v-container>
    <h1 class="text-h4 font-weight-bold text-center mb-10">
      Profile
    </h1>

    <v-card flat>
    <v-row
      v-for="(item, i) in cards"
      :key="i"
      class="mb-10"
      justify="center"
      align="center"
    >
      <template v-if="i % 2 === 0">
        <!-- Text -->
        <v-col cols="6">
          <v-card flat class="d-flex align-center h-full">
            <v-col class="px-6">
              <h1 class="text-h5 font-weight-bold mb-4">{{ item.title }}</h1>
              <p class="subtitle-2 text-grey mb-6">{{ item.text }}</p>
              <v-btn :href="item.btnLink" outlined large>{{ item.btnText }}</v-btn>
            </v-col>
          </v-card>
        </v-col>

        <!-- Image -->
        <v-col cols="6">
          <v-card flat>
            <v-img
              :src="require(`@/assets/${item.image}`)"
              aspect-ratio="1.6"
              class="rounded-lg"
              cover
            />
          </v-card>
        </v-col>
      </template>

      <template v-else>
        <!-- Image -->
        <v-col cols="6">
          <v-card flat>
            <v-img
              :src="require(`@/assets/${item.image}`)"
              aspect-ratio="1.6"
              class="rounded-lg"
              cover
            />
          </v-card>
        </v-col>

        <!-- Text -->
        <v-col cols="6">
          <v-card flat class="d-flex align-center h-full">
            <v-col class="px-6">
              <h1 class="text-h5 font-weight-bold mb-4">{{ item.title }}</h1>
              <p class="subtitle-2 text-grey mb-6">{{ item.text }}</p>
              <v-btn :to="item.btnLink" outlined large>{{ item.btnText }}</v-btn>
            </v-col>
          </v-card>
        </v-col>
      </template>
    </v-row>
    </v-card>
  </v-container>
</template>

<script>
export default {
    data: () => ({
    cards: [
      {
        title: 'My Garden Shop',
        text: 'ร้านขายต้นไม้',
        image: 'plantprofile.webp',
        btnText: 'View Details',
        btnLink: '/shop',
      },
      {
        title: 'My Pet',
        text: 'น้องๆ ที่น่ารักของกระถิน',
        image: 'pet.jpg',
        btnText: 'View Details',
        btnLink: '/mypet',
      },
      {
        title: 'My Hobbies',
        text: 'กิจกรรมยามว่าง ที่ชื่นชอบ',
        image: 'tomato.jpg',
        btnText: 'View Details',
        btnLink: '/myhob',
      },
    ],
  }),
};
</script>
