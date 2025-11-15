<template>
    <div :id="id" class="title">{{ title }}</div>
  </template>
  
  <script>
  export default {
    name: 'title-text',
    props:{
        title: String,
        id:String
    },
  }
  </script>
  
  <style>
  .title{
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.5rem;
    font-weight: bold;
    padding: 8px 0;
  }
  </style>
  