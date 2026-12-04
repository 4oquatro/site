<script setup lang="ts">
import Drawings from '@/prototypes/certificados/Drawings.vue'
import ProtoOption from '@/prototypes/ProtoOption.vue'
import ProtoPage from '@/prototypes/ProtoPage.vue'
</script>

<template>
  <ProtoPage slug="certificados" title="Certificados" brief="O site todo já está com o crachá de papel. Falta decidir o desenho do selo da empresa.">
    <ProtoOption letter="1" name="Desenho do selo da empresa" note="A é o que está no site. Opções da medalha, que valem também para o desenho dentro do crachá."><Drawings :names="['Escudo', 'Estrela', 'Chave', 'Coroa', 'Prédio']" /></ProtoOption>
  </ProtoPage>
</template>
