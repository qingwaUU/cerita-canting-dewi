// Entry for "Cerita Pendek Terbaik untuk Animasi AI": "Canting yang Menggambar Sendiri".
// A short story in Bahasa Indonesia (825 characters) about Dewi, a young batik
// maker in Yogyakarta whose canting wakes the motifs on her cloth the night
// before a festival. Five shots: empty cloth, the first moving line, the motifs
// coming alive, dancing with the canting, the finished cloth at dawn.
// Writes the story to /output/entry.txt for the judge.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const story = `Di bengkel batik kecil di Yogyakarta, Dewi menatap kain putih yang kosong. Besok festival, tetapi tangannya gemetar dan canting tuanya terasa dingin.

Setetes malam jatuh ke kain—dan garis parang itu bergerak.

Motif-motif bangun. Seekor burung mengepak dari ujung kain, daun-daun melayang, ombak biru indigo mengalir ke lantai. Bengkel dipenuhi warna sogan dan biru; tetes lilin menari di udara seperti kunang-kunang.

Dewi tertawa. Canting di tangannya bergerak sendiri, mengikuti irama motif yang hidup. Ia tidak lagi menggambar—ia menari bersama kain.

Saat fajar, kain itu selesai: parang yang mengalir, burung yang terbang, ombak yang tak pernah berhenti. Di festival, orang-orang berkerumun dan kain Dewi berkilau di bawah matahari.

Dewi tersenyum. Kain itu tak pernah kosong—cerita-cerita hanya menunggu dibangunkan.`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), story, 'utf8');
