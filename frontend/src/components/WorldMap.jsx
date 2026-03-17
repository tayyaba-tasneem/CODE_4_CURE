import { MapContainer, TileLayer, CircleMarker, Popup } from "react-leaflet"
import { useEffect } from "react"
import L from "leaflet"

function WorldMap({ countries }) {

useEffect(() => {
setTimeout(() => {
window.dispatchEvent(new Event("resize"))
}, 300)
}, [])

return (

<div style={{
width: "100%",
height: "500px",
position: "relative",
marginTop: "20px"
}}>

<MapContainer
center={[20, 0]}
zoom={2}
minZoom={2}
maxZoom={5}
scrollWheelZoom={false}
style={{ height: "100%", width: "100%" }}
>

<TileLayer
url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
/>

{countries.map((country, i) => {

if (!country.countryInfo) return null

const lat = country.countryInfo.lat
const lng = country.countryInfo.long

return (

<CircleMarker
key={i}
center={[lat, lng]}
radius={Math.sqrt(country.cases) / 120}
pathOptions={{ color: "red" }}
>

<Popup>

<b>{country.country}</b><br />
Cases: {country.cases}<br />
Deaths: {country.deaths}

</Popup>

</CircleMarker>

)

})}

</MapContainer>

</div>

)

}

export default WorldMap