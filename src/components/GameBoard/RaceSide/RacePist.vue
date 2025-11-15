<template>
    <div ref="racePist" class="racePistWrapper">
      <div class="pistNoContainer">
        <span class="rotate90">{{ horse.name }}</span>
      </div>
      <div class="pistNoContainer" :style="trackNoStyles">
        <span class="rotate90">{{ idx + 1 }}</span>
      </div>
      <div class="horseContainer">
        <div ref="horse" class="horse move">
          <HorseIcon class="horseStyle" :style="horseIconStyles" ></HorseIcon>
        </div>
      </div>
    </div>
</template>
<script>
import HorseIcon from '@/assets/HorseIcon.vue'
import { mapGetters, mapActions } from 'vuex'
import { SPEED_FACTOR } from '@/utils/horseList'
import { calculateDuration } from '@/utils/helpers.js'
export default {
  name: 'race-pist',
  components:{
    HorseIcon
  },
  data: () => ({
    horseElement: null
  }),
  props: {
    idx: {
      type: Number,
      required: true
    },
    horse: {
      type: Object,
      required: true,
      validator(value) {
        return Object.prototype.hasOwnProperty.call(value, 'id') && Object.prototype.hasOwnProperty.call(value, 'name') && Object.prototype.hasOwnProperty.call(value, 'condition')
      }
    }
  },
  mounted() {
    this.horseElement = this.$refs?.horse
    this.animationListener()
  },
  methods: {
    ...mapActions({
      SET_HORSE_FINISHED: 'program/SET_HORSE_FINISHED'
    }),
    animationListener(){
      this.horseElement.addEventListener('animationend', () => {
        this.SET_HORSE_FINISHED({ roundId: this.CURRENT_ROUND.id, horseId: this.horse?.id })
      })
    },
    SET_HORSE_SPEED() {
      const container = this.$refs.racePist
      const containerWidth = container.offsetWidth

      const speed = this.horse?.condition * SPEED_FACTOR
      const duration = calculateDuration(this.CURRENT_ROUND.distance, containerWidth, speed)

      this.horseElement.style.setProperty('--duration', `${duration}s`)
      this.horseElement.style.setProperty('--target-width', `${containerWidth - 80}px`)
      this.horseElement.style.animationPlayState = 'running'
    }
  },
  computed: {
    ...mapGetters({
      IS_RACE_RUNNING: 'program/_IS_RACE_RUNNING',
      CURRENT_ROUND: 'program/_GET_CURRENT_ROUND'
    }),
    trackNoStyles() {
      return { opacity: (1 - (0.05 * this.idx)) }
    },
    horseNameStyles() {
      return { backgroundColor: this.horse?.color }
    },
    horseIconStyles() {
      return { color: this.horse?.color }
    }
  },
  watch: {
    IS_RACE_RUNNING(isRunning) {
      if (isRunning) {
        this.SET_HORSE_SPEED()
      } else {
        this.horseElement.style.animationPlayState = 'paused'
      }
    }
  }
}
</script>
<style>
.racePistWrapper{
    position: relative;
    display: flex;
    height: 4rem;
    align-items: center;
    justify-content: flex-start;
    border-width: 1px;
    border-style: dashed;
}
.pistNoContainer{
    display: flex;
    height: 100%;
    width: 2rem;
    flex-shrink: 0;
    transform: translate(0,0) rotate(180deg) skew(0) skewY(0) scaleX(1) scaleY(1);
    align-items: center;
    justify-content: center;
    border-width: 1px;
    border-color: rgb(255 255 255 / 1);
    background-color: rgb(22 101 52 / 1);
    color: rgb(255 255 255 / 1);
}
.rotate90{
    transform: translate(0, 0) rotate(90deg) skew(0) skewY(0) scaleX(1) scaleY(1);
}
.horseStyle{
    width: 60px;
    height: 60px;
}

@keyframes move {
  0% { left: 0 }
  100% { left:var(--target-width) }
}
.horse {
  animation: move var(--duration, 3s) linear;
  animation-fill-mode: both;
  animation-play-state: paused;
  position: relative;
}

.racePistWrapper::after {
  content: "";
  position: absolute;
  top: 0;
  right: 0;
  width: 5px;
  height: 100%;
  background: repeating-linear-gradient(
    180deg,
    #7f7c7c 0 5px,
    white 5px 10px
  );
}
.horseContainer{
  position: relative;
    display: flex;
    height: 100%;
    width: 100%;
    align-items: center;
    padding-left: 0.5rem;
    padding-right: 0.5rem;
    overflow: hidden;
}
</style>