// One decision at a time; invalid input never selects a default.
export async function elegir(preguntar,titulo,opciones,mostrar=console.log){
  mostrar('\n'+titulo+'\n'+opciones.map(([n,t])=>'['+n+'] '+t).join('\n'));
  for(;;){
    const respuesta=String(await preguntar('Elige una opción: ')).trim();
    if(opciones.some(([n])=>n===respuesta))return respuesta;
    mostrar('Opción inválida. Elige '+opciones.map(([n])=>n).join(', ')+'.');
  }
}
