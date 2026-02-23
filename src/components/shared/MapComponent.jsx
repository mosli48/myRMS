//------------------------------------------------------------------
//Imports
//------------------------------------------------------------------
import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

//------------------------------------------------------------------
//Imports
//------------------------------------------------------------------
const ZOOM_LEVEL = 18
const OFFSET = 0.0005;
const rand = (min, max) => Math.random() * (max - min) + min;



//
const popupContent = document.createElement("div").innerHTML = `
<div>
  <h3>🚔 Police Alert: <strong>Unit dispatched</strong></h3>
  <p><strong>Lorem Ipsum</strong> is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.</p>
</div>
`;

//------------------------------------------------------------------
//Tags Geometry
//------------------------------------------------------------------
const tags_geo = {
  //FIRE
  fire: (radius=rand(10, 50), center) => ({
    label: `🔥 Fire Zone (${Math.round(radius)} km)`,
    geometry: "circle",
    shape: [ 
      center, 
      {
        radius,
        color: "orange",
        fillColor: "orange",
        fillOpacity: 0.3
      }
    ]
  }),

  //MEDICAL
  medical: ( center ) => ({
    label: "🏥 Medical Area",
    geometry: "polygon",
    shape: [
      [
        [center[0] + OFFSET, center[1]],
        [center[0] - OFFSET, center[1] - OFFSET],
        [center[0] - OFFSET, center[1] + OFFSET],
      ], 
      {
        color: "blue",
        fillColor: "blue",
        fillOpacity: 0.3,
      }
    ]
  }),

  //POLICE
  police: ( center ) => ({
    label: "🚔 Police Perimeter",
    geometry: "polygon",
    shape: [
      [
        [center[0] + OFFSET, center[1] - OFFSET],
        [center[0] + OFFSET, center[1] + OFFSET],
        [center[0] - OFFSET, center[1] + OFFSET],
        [center[0] - OFFSET, center[1] - OFFSET],
      ], 
      {
        color: "green",
        fillColor: "green",
        fillOpacity: 0.3,
      }
    ]
  }),
}


//---------------------------------------------------------
//AddVisualEffects
//---------------------------------------------------------
function AddVisualEffects(locaton, map, tag) {
  //
  const center = [Number(locaton[0]), Number(locaton[1])]

  //
  const tags_args = {
    fire: [rand(10, 50), center],
    medical: [center],
    police: [center]
  }  
  
  //
  const arg = tags_args[tag]
  console.log("TAG: ", ...arg)
  const entry = tags_geo[tag](...arg)

  L[entry.geometry](...entry.shape)
    .addTo(map)
    .bindPopup(entry.label);
}


//---------------------------------------------------------
//Cmp: MapComponent
//---------------------------------------------------------
function MapComponent({ location, tags }) {
  const mapRef = useRef(null);
  const mapInstance = useRef(null);

  //
  useEffect(() => {
    if (!mapInstance.current) {
      mapInstance.current = L.map(mapRef.current).setView(
        [location.latitude, location.longitude], ZOOM_LEVEL);

      //
      L.tileLayer(
        "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
        {
          attribution: "&copy; OpenStreetMap contributors",
        }
      ).addTo(mapInstance.current);

      // Example marker
      L.marker([location.latitude, location.longitude])
        .addTo(mapInstance.current)
        .bindPopup(popupContent);
    }

    //
    AddVisualEffects([location.latitude, location.longitude], mapInstance.current, tags[3])

    //
    return () => {
      if (mapInstance.current) {
        mapInstance.current.remove();
        mapInstance.current = null;
      }
    };
  }, []);

  //
  return <div ref={mapRef} style={{ height: "500px", width: "100%" }} />;
}

//------------------------------------------------------------------
//Exports
//------------------------------------------------------------------
export default MapComponent;
//------------------------------------------------------------------