export function crearOwnerDirecto(){
  let activa=null, epoca=0;
  const permisos=new WeakMap();
  const coincide=(a,b)=>Boolean(a&&b&&a.chat===b.chat&&a.usuario===b.usuario);
  const autorizada=id=>Boolean(activa&&id&&activa.usuario===id.usuario);
  const valido=msg=>Boolean(msg&&typeof msg==='object'&&!msg.__eveIAInterno);
  return Object.freeze({
    activar(id,{manual=false}={}){
      if(!manual||!id?.chat||!id?.usuario)return false;
      if(!autorizada(id))epoca++;
      activa={...id};
      return true;
    },
    autorizada,
    otorgar(id,msg,{manual=false}={}){
      if(!manual||!valido(msg)||!autorizada(id))return false;
      activa={...id};
      permisos.set(msg,{...id,epoca});
      return true;
    },
    permiso(id,msg){
      if(!valido(msg)||!autorizada(id))return false;
      const p=permisos.get(msg);
      return Boolean(p&&p.epoca===epoca&&coincide(p,id));
    },
    cerrar(id){
      if(!autorizada(id))return false;
      activa=null;epoca++;return true;
    },
    revocar(){activa=null;epoca++},
    get chatActivo(){return activa?.destino||activa?.usuario||''},
    get estado(){return activa?'activa':'cerrada'}
  });
}
