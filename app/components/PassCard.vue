<script setup lang="ts">
import { certificateTypes, type CertificateType } from '@/certificates'
import { code128 } from '@/certificates/barcode'
import { NUMERALS, passes } from '@/certificates/pass'
import PixelRows from './PixelRows.vue'

/**
 * The paper pass of a certificate: a light access pass with a band in the certificate's colour, the seal (the
 * emblem, stamped in that colour), whose it is, until when and the code. It has thickness and a back, so it can turn in 3D.
 * 220×326 with its clip. A certificate that no longer stands loses its colour.
 */
const props = withDefaults(defineProps<{ type: CertificateType; holder: string; validity: string; code: string; example?: boolean; standing?: boolean }>(), { standing: true })
const pass = passes[props.type]
const name = certificateTypes[props.type].name
// A real barcode (Code 128) of the certificate's code.
const barcode = code128(props.code)
</script>

<template>
  <div class="pass" :class="{ off: !standing }" :style="{ '--band': standing ? pass.band : '#8e8e93' }">
    <span class="shade" />
    <span v-for="n in 3" :key="n" class="edge" :style="{ transform: `translateZ(${-2 * n}px)` }" />
    <div class="face front">
      <div class="head"><PixelRows :rows="NUMERALS" class="numerals" /><b>{{ pass.word }}</b></div>
      <div class="seal"><PixelRows :rows="pass.mark" /></div>
      <span v-if="example" class="tag">exemplo</span>
      <b class="name">{{ name }}</b>
      <dl class="rows">
        <div><dt>de</dt><dd>{{ holder }}</dd></div>
        <div><dt>prazo</dt><dd>{{ validity }}</dd></div>
        <div><dt>código</dt><dd>{{ code }}</dd></div>
      </dl>
      <svg class="bars" :viewBox="`0 0 ${barcode.width} 1`" preserveAspectRatio="none" shape-rendering="crispEdges" role="img" :aria-label="`Código de barras: ${code}`">
        <rect v-for="bar in barcode.bars" :key="bar.x" :x="bar.x" y="0" :width="bar.width" height="1" />
      </svg>
    </div>
    <div class="face rear" aria-hidden="true">
      <PixelRows :rows="NUMERALS" class="numerals" />
      <span>confira em 4o4.com.br/certificado</span>
      <b>{{ code }}</b>
    </div>
    <span class="clip" />
  </div>
</template>

<style scoped>
.pass {
  --s: 6px;
  /* A rectangle with its corners cut in two steps of --s: the pixel corner of the brand. */
  --corners: polygon(calc(2 * var(--s)) 0, calc(100% - 2 * var(--s)) 0, calc(100% - 2 * var(--s)) var(--s), calc(100% - var(--s)) var(--s), calc(100% - var(--s)) calc(2 * var(--s)), 100% calc(2 * var(--s)), 100% calc(100% - 2 * var(--s)), calc(100% - var(--s)) calc(100% - 2 * var(--s)), calc(100% - var(--s)) calc(100% - var(--s)), calc(100% - 2 * var(--s)) calc(100% - var(--s)), calc(100% - 2 * var(--s)) 100%, calc(2 * var(--s)) 100%, calc(2 * var(--s)) calc(100% - var(--s)), var(--s) calc(100% - var(--s)), var(--s) calc(100% - 2 * var(--s)), 0 calc(100% - 2 * var(--s)), 0 calc(2 * var(--s)), var(--s) calc(2 * var(--s)), var(--s) var(--s), calc(2 * var(--s)) var(--s));
  position: relative;
  width: 220px;
  height: 326px;
  flex: none;
  transform-style: preserve-3d;
  color: #0e0e10;
  text-align: left;
}
/* No longer standing: the paper greys and the print fades with the band. */
.pass.off .front {
  background: #d2d2d7;
  color: #6e6e73;
}
.pass.off .bars {
  fill: #8e8e93;
}
.pass.off .rows div {
  border-color: #b8b8bd;
}
.pass > * {
  position: absolute;
}
.clip {
  top: 0;
  left: 50%;
  width: 44px;
  height: 26px;
  margin-left: -22px;
  background: #a1a1a6;
  box-shadow: inset 0 0 0 4px #6e6e73;
  transform: translateZ(2px);
}
.edge,
.face {
  inset: 16px 0 0;
  clip-path: var(--corners);
}
.edge {
  background: #a1a1a6;
}
/* A soft shadow under the paper, so the pass does not melt into a light page. Seen from the front only. */
.shade {
  inset: 28px 6px -6px;
  background: rgb(0 0 0 / 0.22);
  filter: blur(16px);
  backface-visibility: hidden;
  transform: translateZ(-8px);
}
.face {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  backface-visibility: hidden;
  background: #fff;
  font-family: var(--font-sans, inherit);
}
/* The slot the clip goes through. */
.face::before {
  content: '';
  position: absolute;
  top: 10px;
  left: 50%;
  width: 40px;
  height: 8px;
  margin-left: -20px;
  background: #000;
  opacity: 0.5;
}
.head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 28px 20px 14px;
  background: var(--band);
  color: #fff;
}
.head .numerals {
  width: 50px;
}
.head b,
.rows,
.tag,
.rear {
  font-family: var(--font-mono, ui-monospace, monospace);
}
.head b {
  font-size: 13px;
  line-height: 1;
  letter-spacing: 0.14em;
}
/* The seal: the emblem, stamped in the certificate's colour. */
.seal {
  width: 60px;
  margin: 16px 20px 0;
  padding: 9px;
  background: var(--band);
  color: #fff;
}
.tag {
  top: 92px;
  right: 20px;
  position: absolute;
  padding: 2px 6px;
  border: 1px solid currentColor;
  font-size: 10px;
  line-height: 1.4;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  opacity: 0.7;
}
.name {
  margin: 10px 20px 0;
  font-size: 20px;
  line-height: 1.05;
  letter-spacing: -0.02em;
}
.rows {
  display: grid;
  margin: 10px 20px 0;
  font-size: 10.5px;
  line-height: 1.4;
}
.rows div {
  display: flex;
  justify-content: space-between;
  gap: 8px;
  padding: 5px 0;
  border-top: 1px solid #d2d2d7;
}
.rows dt {
  color: #6e6e73;
}
.rows dd {
  margin: 0;
  text-align: right;
}
/* The paper on each side of the bars is the quiet zone a reader needs. */
.bars {
  flex: none;
  width: calc(100% - 24px);
  height: 22px;
  margin: auto 12px 16px;
  fill: #0e0e10;
}
.rear {
  align-items: center;
  justify-content: center;
  gap: 14px;
  background: #0e0e10;
  color: #f5f5f7;
  font-size: 10.5px;
  text-align: center;
  transform: translateZ(-7px) rotateY(180deg);
}
.rear .numerals {
  width: 110px;
}
.rear b {
  font-size: 16px;
  letter-spacing: 0.04em;
}
</style>
