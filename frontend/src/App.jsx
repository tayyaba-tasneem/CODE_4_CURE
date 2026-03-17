import { useEffect, useState } from "react"
import axios from "axios"

import WorldMap from "./components/WorldMap"

import {
Chart as ChartJS,
CategoryScale,
LinearScale,
PointElement,
LineElement,
Title,
Tooltip,
Legend
} from "chart.js"

import { Line } from "react-chartjs-2"

ChartJS.register(
CategoryScale,
LinearScale,
PointElement,
LineElement,
Title,
Tooltip,
Legend
)

function App() {

const [global,setGlobal] = useState({})
const [countries,setCountries] = useState([])
const [top,setTop] = useState([])
const [search,setSearch] = useState("")

useEffect(()=>{

axios.get("http://localhost:5000/api/global")
.then(res=>setGlobal(res.data))

axios.get("http://localhost:5000/api/countries")
.then(res=>setCountries(res.data))

axios.get("http://localhost:5000/api/top10")
.then(res=>setTop(res.data))

},[])

const chartData = {

labels: top.map(c=>c.country),

datasets:[
{
label:"Cases",
data: top.map(c=>c.cases),
borderColor:"teal",
backgroundColor:"rgba(0,128,128,0.2)"
}
]

}

const filteredCountries = countries.filter(c =>
c.country.toLowerCase().includes(search.toLowerCase())
)

return (

<div style={{
maxWidth:"1200px",
margin:"auto",
padding:"20px",
color:"white"
}}>

<h1 style={{textAlign:"center"}}>Disease Surveillance Dashboard</h1>

<h2>Global Statistics</h2>

<div style={{
display:"flex",
justifyContent:"space-between",
background:"#111",
padding:"20px",
borderRadius:"10px"
}}>

<div>
<h3>Total Cases</h3>
<p>{global.cases}</p>
</div>

<div>
<h3>Total Deaths</h3>
<p>{global.deaths}</p>
</div>

<div>
<h3>Total Recovered</h3>
<p>{global.recovered}</p>
</div>

</div>

<h2 style={{marginTop:"40px"}}>Top 10 Countries by Cases</h2>

<div style={{width:"100%",height:"400px"}}>
<Line data={chartData}/>
</div>

<h2 style={{marginTop:"40px"}}>Global Disease Map</h2>

<WorldMap countries={filteredCountries}/>

<h2 style={{marginTop:"40px"}}>Search Country / Region</h2>

<input
type="text"
placeholder="Search country..."
value={search}
onChange={(e)=>setSearch(e.target.value)}
style={{
padding:"10px",
width:"300px",
marginBottom:"20px",
borderRadius:"5px"
}}
/>

<h2>Country Data</h2>

<div style={{
maxHeight:"400px",
overflowY:"auto",
border:"1px solid gray"
}}>

<table style={{
width:"100%",
borderCollapse:"collapse"
}}>

<thead>

<tr>
<th>Country</th>
<th>Cases</th>
<th>Deaths</th>
<th>Recovered</th>
</tr>

</thead>

<tbody>

{filteredCountries.slice(0,20).map((c,i)=>(
<tr key={i}>
<td>{c.country}</td>
<td>{c.cases}</td>
<td>{c.deaths}</td>
<td>{c.recovered}</td>
</tr>
))}

</tbody>

</table>

</div>

</div>

)

}

export default App