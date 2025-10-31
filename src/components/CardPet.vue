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
              <!-- <v-btn :href="item.btnLink" outlined large>{{ item.btnText }}</v-btn> -->
            </v-col>
          </v-card>
        </v-col>

        <!-- Image -->
        <v-col cols="6">
        <v-img
            :src="require(`@/assets/${item.image}`)"
            class="rounded-lg"
            width="100%"
            height="100%"
            contain
        />
        </v-col>

      </template>

      <template v-else>
        <!-- Image -->
       <v-col cols="6">
        <v-img
            :src="require(`@/assets/${item.image}`)"
            class="rounded-lg"
            width="100%"
            height="100%"
            contain
        />
        </v-col>
        <!-- Text -->
        <v-col cols="6">
          <v-card flat class="d-flex align-center h-full">
            <v-col class="px-6">
              <h1 class="text-h5 font-weight-bold mb-4">{{ item.title }}</h1>
              <p class="subtitle-2 text-grey mb-6">{{ item.text }}</p>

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
        title: 'Nene',
        text: 'ชื่อ : น้องเนเน่ (ไอ่เน่) แมวที่เก็บมาเลี้ยงจากใต้ท้องรถครูตั้งแต่สมัยมัธยมปลาย ปัจจุบันอายุ 5 ขวบ เป็นพี่ใหญ่',
        image: 'nene.png',
        btnText: 'View Details',
        btnLink: '/mypet',
      },
      {
        title: 'Dodo',
        text: 'ชื่อ : โดโด้ (น้องโด้) สุนัขข้างบ้านที่คุณแม่เอามาเลี้ยง อายุ 2 ขวบ ขี้กลัวมาก',
        image: 'dodo.png',
        btnText: 'Website',
        btnLink: 'https://example.com',
      },
    //   {
    //     title: 'Arn',
    //     text: 'ชื่อ : อาน (อาาาาาาานนนน!!) คุณแม่เอาเลี้ยง ตอนแรกขี้กลัว ตอนนี้เหิมเกริม ดื้อมาก ซนมาก',
    //     image: 'arn.png',
    //     btnText: 'Website',
    //     btnLink: 'https://example.com',
    //   },
    ],
  }),
};
</script>
