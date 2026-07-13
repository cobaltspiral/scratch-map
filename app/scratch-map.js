'use client';

import { MapContainer, TileLayer, GeoJSON } from 'react-leaflet';
import { useEffect, useState } from 'react';

function style(feature) {
    return {
        fillColor: 'gray',
        weight: 1,
        opacity: 1,
        color: 'black',
        fillOpacity: 0.4
    };
}

function onEachFeature(feature, layer) {

    let selected = false;

    const clickedStyle = {
        weight: 2,
        color: '#EB33A4',
        fillColor: '#EB33A4',
        fillOpacity: 0.5,          
    };
    layer.on({
        mouseover(e) {
            if (!selected) {
                e.target.setStyle({
                    weight: 5,
                    color: '#EB33A4',
                    fillColor: '#EB33A4',
                    fillOpacity: 0.5,
                });
            }
        },

        mouseout(e) {
            e.target.setStyle(selected ? clickedStyle : style(feature));
        },

        click(e) {
            selected = !selected;
            e.target.setStyle(selected ? clickedStyle : style(feature));
        }
    });
}

export default function ScratchMap() {
    const [countries, setCountries] = useState(null);

    useEffect(() => {
        fetch('https://raw.githubusercontent.com/johan/world.geo.json/master/countries.geo.json')
            .then(response => response.json())
            .then(data => {
                setCountries(data);
            })
            .catch(error => {
                console.error('Error loading GeoJSON:', error);
            });
    }, []);

    return (
        <div>
            <MapContainer id="my-leaflet-container" center={[20, 0]} zoom={3} minZoom={0} maxZoom={20} height="100vh" width="100vw" worldCopyJump={false}>
                <TileLayer
                    attribution='&copy; <a href="https://www.stadiamaps.com/" target="_blank">Stadia Maps</a> &copy; <a href="https://www.stamen.com/" target="_blank">Stamen Design</a> &copy; <a href="https://openmaptiles.org/" target="_blank">OpenMapTiles</a> &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://tiles.stadiamaps.com/tiles/stamen_toner/{z}/{x}/{y}{r}.png"
                    noWrap={true}
                />
                {countries && (
                    <GeoJSON data={countries} style={style} onEachFeature={onEachFeature} />
                )}  
            </MapContainer>
        </div>
    );
}