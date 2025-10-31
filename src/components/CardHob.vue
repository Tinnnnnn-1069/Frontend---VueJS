<template>
  <v-container>
    <h1 class="text-h4 font-weight-bold text-center mb-10">
      My Hobbies
    </h1>

    <v-row justify="center" align="stretch" dense>
      <v-col
        v-for="(item, i) in cards"
        :key="i"
        cols="12"
        md="6"
      >
        <v-card class="pa-4" outlined>
        <!-- รูป -->
        <v-img
            :src="require(`@/assets/${item.image}`)"
            height="300"
            class="rounded-lg mb-4"
            cover
        />

        <!-- เนื้อหา -->
        <v-card-text class="text-center">
            <h2 class="text-h6 font-weight-bold mb-2">
            {{ item.title }}
            </h2>
            <p class="subtitle-2 text-grey">
            {{ item.text }}
            </p>
        </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <v-btn color="yellow darken-2" class="mt-6" large :to="'/'">Back</v-btn>

  </v-container>
</template>

<script>
export default {
  data: () => ({
    cards: [
      {
        title: 'Drawing',
        text: 'การวาดภาพ',
        image: 'tomato.jpg',
      },
      {
        title: 'Handmade',
        text: 'ทำงาน handmade ต่างๆ',
        image: 'clay.jpg',
      },
            {
        title: 'Youtube',
        text: 'ดู Youtube (ดูพี่เอก hrk เล่น Amoung Us)',
        image: 'youtube.jpg',
      },
            {
        title: 'Game',
        text: 'เล่นเกมต่างๆ',
        image: 'game.jpg',
      },
    ],
  }),
};
</script>
