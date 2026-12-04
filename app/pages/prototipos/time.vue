<script setup lang="ts">
import ProtoOption from '@/prototypes/ProtoOption.vue'
import ProtoPage from '@/prototypes/ProtoPage.vue'
import NamesAsType from '@/prototypes/time/NamesAsType.vue'
import OverlapSheet from '@/prototypes/time/OverlapSheet.vue'
import PortraitGrid from '@/prototypes/time/PortraitGrid.vue'
</script>

<template>
  <ProtoPage slug="time" title="Time" brief="Três jeitos de mostrar quem está por trás da 4o4. As pessoas são provisórias e os retratos são pixels gerados a partir do nome, até existirem fotos.">
    <ProtoOption letter="A" name="Grade de retratos" note="Quatro retratos quadrados iguais, um deles no vermelho."><PortraitGrid /></ProtoOption>
    <ProtoOption letter="B" name="Nomes como tipografia" note="Sem grade: os nomes bem grandes, em linhas, com a função ao lado."><NamesAsType /></ProtoOption>
    <ProtoOption letter="C" name="Sobreposição" note="Um bloco vermelho com a frase de como a 4o4 trabalha e uma folha clara por cima, com as pessoas."><OverlapSheet /></ProtoOption>
  </ProtoPage>
</template>
