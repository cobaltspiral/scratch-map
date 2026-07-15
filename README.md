# scratch-map

An interactive world scratch map built with Next.js and Leaflet. Hover over a country to highlight it, then click to mark it in pink 💗

<p align="center">
  <img
  src="./demo.gif"
  alt="scratch map demo gif"
  width=600
  />
</p>

## Built with:

- Next.js
- React
- [React Leaflet](https://react-leaflet.js.org/)
- [Leaflet](https://leafletjs.com/)
- JavaScript
- CSS
- GeoJSON

<br>

## Run locally

1. Clone the repository:

   ```bash
   git clone https://github.com/cobaltspiral/scratch-map.git
   ```

2. Open the project folder:

   ```bash
   cd scratch-map
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

<br> 

## Version history

| Version | Date | Changes |
| --- | --- | --- |
| 0.1.0 | July 2026 | First working version: interactive map, country hover effects, and click-to-select behaviour. |

<br> 

## Planned improvements

- Save selected countries so they remain selected after refreshing the page
- Allow users to create accounts and login
- Add a counter showing the number of selected countries
- Display country names on hover or click
- Add a colour picker for custom map styles
- Make the layout more mobile-friendly
- Deploy a live version of the project

<br> 

## Credits

- Map tiles: [Stadia Maps](https://www.stadiamaps.com/), [Stamen Design](https://www.stamen.com/), and [OpenStreetMap](https://www.openstreetmap.org/)
- Country boundary data: [johan/world.geo.json](https://github.com/johan/world.geo.json)
