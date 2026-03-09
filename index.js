function getTime(){
    let d=new Date()
    // d获得系统当前时间
    let yy=d.getFullYear()
    let mm=d.getMonth()+1
    let dd=d.getDate()
    let hh=d.getHours()
    let min=d.getMinutes()
    let ss=d.getSeconds()
    let str=yy+"年"+mm+"月"+dd+"日"+hh+"时"+min+"分"+ss+"秒";
    document.getElementById("time_span").innerHTML=str

}
setInterval('getTime()',1000)
 