import projects from '../data/projects.json'
import risks from '../data/risks.json'
import milestones from '../data/milestones.json'
import communications from '../data/communications.json'
export function predictDelays(){const alerts=[];const obs=milestones.filter(m=>m.estado==='observado');if(obs.length){alerts.push({type:'delay',message:`Entregable "${obs[0].hito}" avanza más lento de lo esperado; riesgo de +2 semanas.`})}projects.forEach(p=>{if(p.avance<50)alerts.push({type:'delay',message:`Proyecto "${p.nombre}" con avance ${p.avance}%. Posible retraso.`})});return alerts}
export function findCriticalDependencies(){return[{from:'Integración SAP-GIS',to:'Pruebas end-to-end',critical:true,suggestion:'Reasignar 1 dev a Integración para evitar cuello de botella.'}]}
export function summarizeComms(){const resumen={};communications.forEach(c=>{resumen[c.proyectoId]=(resumen[c.proyectoId]||0)+1});return `Brief: ${Object.keys(resumen).length} proyectos con actividad. Acciones logísticas en curso y estimación SAP lista para revisión.`}
export function reprioritize(tasks=[{id:1,name:'Configurar Fortinet',impact:5},{id:2,name:'Coordinar validación SAP',impact:4},{id:3,name:'Actualizar cronograma',impact:2}]){return tasks.sort((a,b)=>b.impact-a.impact)}
export function scopeDrift(){return {addedFeatures:2,removedFeatures:0,impactDays:7,budgetImpactPct:8}}
export function generatePresentationDeck(){return[{title:'Estado General',bullets:['3 proyectos activos','1 en riesgo','Entregables críticos controlados']},{title:'Riesgos',bullets:['Firewall y SAP priorizados','Mitigaciones en curso']},{title:'Próximos Pasos',bullets:['Validar sedes provincia','Aprobar estimación SAP','Actualizar cronograma']}]}