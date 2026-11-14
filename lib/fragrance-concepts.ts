import { scents } from './content';

// Editorial scent concepts used in guides. The shop uses the current fragrance catalogue.
const editorialConcepts = [
 {name:'Ivory Lobby',family:'Citrus · tea · woods',notes:'Bergamot, white tea, cedar',mood:'Polished and welcoming',color:'#d6cabb'},
 {name:'Santal Residence',family:'Soft woods · amber',notes:'Sandalwood, iris, amber',mood:'Warm and understated',color:'#bea78e'},
 {name:'Verdant Courtyard',family:'Green · aromatic',notes:'Neroli, fig leaf, vetiver',mood:'Airy and green',color:'#9aa691'},
 {name:'Midnight Suite',family:'Floral · woody',notes:'Saffron, rosewood, soft oud',mood:'Intimate and distinctive',color:'#9b8580'},
 {name:'Coastal Gallery',family:'Mineral · fresh woods',notes:'Mineral air, sage, pale woods',mood:'Fresh and restrained',color:'#aab9b5'},
 {name:'Quiet Library',family:'Tea · leather · woods',notes:'Black tea, suede, cedar',mood:'Composed and woody',color:'#a99d89'}
];

export const fragranceConcepts = [...scents, ...editorialConcepts];
