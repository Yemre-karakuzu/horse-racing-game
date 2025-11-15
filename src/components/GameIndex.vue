<template>
    <div class="gameContainer">
        <HorseListIndex></HorseListIndex>
        <RaceSideIndex></RaceSideIndex>
        <ProgramAndResultSideIndex></ProgramAndResultSideIndex>
    </div>
  </template>
  
  <script>
import HorseListIndex from './GameBoard/HorseListIndex.vue';
import ProgramAndResultSideIndex from './GameBoard/ProgramAndResultSideIndex.vue';
import RaceSideIndex from './GameBoard/RaceSideIndex.vue';

 
  export default {
    name: 'GameIndex',
    components: {
        HorseListIndex,
        RaceSideIndex,
        ProgramAndResultSideIndex
    }
  }
  </script>
  
  <style>
  .gameContainer{
    display: flex;
    width: 100%;
    height:94vh;
  }
  </style>
  