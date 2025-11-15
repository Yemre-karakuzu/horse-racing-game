<template>
    <div class="headerContainer" >
        <Title title="Horse Racing"></Title>
        <div class="btnContainer">
          <button @click="generateProgram">GENERATE PROGRAM</button>
          <button @click="toggleProgram">{{startPauseBtnTitle}}</button>
        </div>
    </div>
  </template>
  
  <script>
  import Title from './common/Title.vue';
  import { mapActions, mapMutations, mapGetters } from 'vuex'

  export default {
    name: 'Header-App',
    components: {
      Title,
    },
    methods: {
    ...mapActions({
      GENERATE_PROGRAM: 'program/GENERATE_PROGRAM'
    }),
    ...mapMutations({
      toggleProgram: 'program/TOGGLE_PROGRAM',
      SET_PROGRAM: 'program/SET_PROGRAM'
    }),
    generateProgram() {
      if(this._IS_RACE_RUNNING) this.SET_PROGRAM(null)
      this.$nextTick(() => {
        this.GENERATE_PROGRAM()
      })
    }
  },
  computed: {
    ...mapGetters({
      _IS_RACE_RUNNING: 'program/_IS_RACE_RUNNING',
    }),
    startPauseBtnTitle(){
      return this._IS_RACE_RUNNING ? "PAUSE" : "START" 
    }
  }
  }
  </script>
  
  <style>
  .headerContainer{
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content:space-between ;
    background-color: rgb(252 165 165);
    height: 14px;
    padding:.5rem;
    box-shadow: 0px 10px 25px #dddddd;
  }
  .btnContainer{
    display: flex;
    align-items: center;
    justify-content:flex-start ;
    column-gap:10px
  }
  </style>
  