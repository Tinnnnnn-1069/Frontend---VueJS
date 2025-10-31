<template>
  <v-main class="about-bg">
    <v-container class="d-flex align-center justify-center fill-height">
      <v-row align="center" justify="center">
        <v-col cols="8" offset="1">
          <v-card
            flat
            class="pa-10 d-flex align-center justify-center"
            color="rgba(255,255,255,0.8)"
          >
            <v-col cols="12" md="6">
              <v-col cols="12" class="d-flex justify-center">
                <v-img
                  src="@/assets/aboutme.jpg"
                  max-width="250"
                  max-height="250"
                  class="rounded-circle"
                  cover
                />
              </v-col>
              <v-row align="center" class="mb-6">
                <v-col cols="2" class="d-flex justify-center">
                  <v-img
                    src="@/assets/facebook.png"
                    max-width="60"
                    max-height="60"
                    contain
                  />
                </v-col>
                <v-col cols="10" class="d-flex align-center">
                  <p class="text-h5 font-weight-bold mb-0">
                    Kanyarat Senbunmee
                  </p>
                </v-col>
              </v-row>

              <v-row align="center" class="mb-6">
                <v-col cols="2" class="d-flex justify-center">
                  <v-img
                    src="@/assets/instagram.png"
                    max-width="60"
                    max-height="60"
                    contain
                  />
                </v-col>
                <v-col cols="10" class="d-flex align-center">
                  <p class="text-h5 font-weight-bold mb-0">accia_z</p>
                </v-col>
              </v-row>

              <v-row align="center">
                <v-col cols="2" class="d-flex justify-center">
                  <v-img
                    src="@/assets/line.png"
                    max-width="60"
                    max-height="60"
                    contain
                  />
                </v-col>
                <v-col cols="10" class="d-flex align-center">
                  <p class="text-h5 font-weight-bold mb-0">ถิ น.-</p>
                </v-col>
              </v-row>
              <v-row justify="center" class="mt-10">
                <v-btn color="yellow darken-2" large :to="'/'"> Back </v-btn>
              </v-row>
            </v-col>
          </v-card>
        </v-col>
      </v-row>
    </v-container>
  </v-main>
</template>

<script>
export default {};
</script>

<style scoped>
</style>
