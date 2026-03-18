const cropCWR={

Rice:8,
Wheat:6,
Maize:5,
Sugarcane:9,
Cotton:7,
Banana:10,
Tomato:6

}

const soilSRR={

Clay:0.9,
Sandy:0.4,
Loamy:0.7,
Red:0.6,
Black:0.8

}

const irrigationEfficiency={

Flood:0.5,
Surface:0.6,
Subsurface:0.75,
Sprinkler:0.8,
Drip:0.9

}


function calculateWater(crop,soil,method,area){

const CWR=cropCWR[crop]||5
const SRR=soilSRR[soil]||0.5
const efficiency=irrigationEfficiency[method]||0.7

const RF=20

let water=((CWR*area)-(SRR*RF))/efficiency

if(water<0) water=0

return Math.round(water)

}



function generateSchedule(){

const now=new Date()

let irrigationDate=new Date(now)

irrigationDate.setDate(now.getDate()+1)

let start="06:00 AM"
let end="07:00 AM"

return{

date:irrigationDate.toLocaleDateString(),
time:start+" - "+end

}

}

module.exports={

calculateWater,
generateSchedule

}