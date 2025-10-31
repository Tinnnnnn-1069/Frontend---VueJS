<template>
  <v-main class="about-bg">
    <v-container class="mt-10 d-flex justify-center">
      <v-row align="center" justify="center">
        <v-col justify="center">
          <v-card
            flat
            class="pa-10 d-flex align-center"
            color="rgba(255,255,255,0.8)"
          >
            <v-row align="center" class="d-flex justify-center">
              <v-col cols="3">
                <h1 class="display-1 font-weight-bold mb-4 text-left">
                  Grade Calculate
                </h1>
                <v-text-field
                  v-model="point"
                  name="point"
                  label="คะแนน"
                  id="point"
                  outlined
                  dense
                  color="deep-purple accent-4"
                />
                <v-row align="center" class="d-flex justify-center">
                  <v-btn color="yellow darken-2" large @click="calGrade"
                    >Submit</v-btn
                  >
                </v-row>
                <v-row class="mt-10 d-flex justify-center">
                  <div v-if="grade" class="text-center">
                    <h2 class="font-weight-bold">เกรดที่ได้: {{ grade }}</h2>
                    <v-alert
                      v-if="grade"
                      type="success"
                      class="mt-4 d-flex justify-center align-center font-weight-bold"
                      border="left"
                      elevation="2"
                    >
                      {{ grade }}
                    </v-alert>
                  </div>
                </v-row>
                <v-alert v-if="errorMsg" type="error" class="mt-4">
                  {{ errorMsg }}
                </v-alert>
              </v-col>
            </v-row>
          </v-card>
        </v-col>
      </v-row>
    </v-container>
  </v-main>
</template>

<script>
export default {
  data() {
    return {
      point: "",
      grade: "",
      errorMsg: "",
    };
  },
  methods: {
    calGrade() {
      this.errorMsg = "";
      this.grade = "";

      const score = Number(this.point);

      if (isNaN(score) || this.point === "") {
        this.errorMsg = "กรุณากรอกเป็นตัวเลขเท่านั้น";
        return;
      }
      if (score < 0 || score > 100) {
        this.errorMsg = "กรุณากรอกคะแนนระหว่าง 0 - 100";
        return;
      }

      if (score >= 80) this.grade = "A";
      else if (score >= 70) this.grade = "B";
      else if (score >= 60) this.grade = "C";
      else if (score >= 50) this.grade = "D";
      else this.grade = "F";
    },
  },
};
</script>

<style scoped>
</style>
