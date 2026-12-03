// v2.73 — port detail access, independent of the public map labels.
export function portAccess(port,side,{busy=false,locked=true}={}){
 const own=Boolean(port&&port.owner===side);
 return {own,canManage:own&&!busy&&!locked};
}
