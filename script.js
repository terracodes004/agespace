let name;
let age;
function cal(agee){
    age=Number(agee)
    let days=age*365.25
    let hours = days*24
    let minute = hours*60
    let second = minute*60
    return [days, hours, minute, second]
}

