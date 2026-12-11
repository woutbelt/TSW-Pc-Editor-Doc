---
id: lidar-and-dem
title: LIDAR & Elevation Data
sidebar_position: 1
---

# Terrain: LIDAR & Elevation Data

This guide covers sourcing, converting, and applying LIDAR and Digital Elevation Model (DEM) data to your Train Sim World routes.

## Standard LIDAR Import Tutorial (QGIS)

This workflow utilizes QGIS to prepare LIDAR data for the TSW Editor[cite: 1]. 

1. **Get LIDAR data:** Ensure your data format is readable by QGIS (e.g., `.xyz`) and note the Coordinate Reference System (CRS)[cite: 1]. Make sure your data extends slightly beyond the route you need[cite: 1].
2. **Import into QGIS:** Import all LIDAR tiles[cite: 1]. 
3. **Merge Layers:** Go to `Raster > Miscellaneous > Merge`. Select all layers, set it to save as a file, and click `Run`[cite: 1]. *Note: Always save to a file instead of a temp file to avoid error code one when warping*[cite: 1].
4. **Clean up View:** Hide all layers to prevent PC lag and keep only the merged layer[cite: 1].
5. **Set Layer CRS:** Right-click the layer > `Layer CRS > Set Layer CRS`, and assign the correct CRS for your data (e.g., `EPSG:25832`)[cite: 1].
6. **Reproject:** Go to `Raster > Projections > Warp (Reproject)`. Set the target CRS to `EPSG:3857 - WGS 84 / Pseudo-Mercator`, resampling to `bilinear`, and resolution to `1.0`[cite: 1].
7. **Retile:** Open Processing Toolbox > `GDAL > Raster miscellaneous > Retile`. Use the reprojected layer as the input, enter a tile width and height (e.g., 3000x3000 or 2500x2500), and output to a directory in `GEOTiff` format[cite: 1].
8. **Clean and Convert:** Delete files that are entirely black (all zeros), the wrong size, or more than half empty[cite: 1]. Convert every `.tif` tile to `.asc` using GDAL translate, and delete `.aux.xml` and `.prj` files[cite: 1]. Verify that `.asc` files have 3000 rows/cols and a cellsize of 1.0[cite: 1].
9. **Apply in Editor:** Import the files into an empty folder in the TSW Editor. In Route Building Mode, click "Snap Landscape To Track", select all imported tiles, and click "Use Selected Assets"[cite: 1]. Right-click a highlighted tile in the viewport that is covered by LIDAR and select "Apply Lidar data to selected Landscape Proxys"[cite: 1]. *Never apply this to a tile outside your LIDAR coverage, or it will be flattened*[cite: 1].

## Converting .laz / .las Files
When working with `.laz` or `.las` formats, LAStools is required alongside QGIS to prevent watermarks and handle the data[cite: 1].

1. **Install LAStools:** Unzip LAStools directly to your `C:\` root drive (e.g., `C:\LASTools`) to avoid pathfinding errors caused by special characters or spaces[cite: 1].
2. **Setup QGIS:** Install the LASTools plugin in QGIS and configure the path in Settings > Options > Processing > Providers[cite: 1].
3. **Organize Data:** Place your `.las/.laz` files in a path without spaces (e.g., a new folder on the Desktop) and note the CRS[cite: 1].
4. **Split Files:** To bypass LAStools limitations, run `lassplit` as a batch process, adding `-split 1000000` to the additional command line parameters[cite: 1]. Autofill the column, name the output file format `.laz` (or `.las`), and select All files `(*.*)` to prevent invalid name bugs[cite: 1].
5. **Convert to .tif:** Run `blast2dem (folder)` on the split files. Filter by `keep_class 2` to isolate elevation data and set the output format to `.tif`[cite: 1]. 
6. **Assign CRS:** Load the `.tif` files into QGIS, highlight them all, and set the Layer CRS to your original EPSG code[cite: 1].

## Sourcing Track Gradient Data
For highly accurate track gradients, use the "Profile Tool" plugin in QGIS rather than relying solely on Lidar landscape snapping in the editor[cite: 1].

1. Create a "Temporary Scratch Layer" with the Geometry Type set to LineString[cite: 1].
2. Draw a line that stays between the tracks or within the width of the embankment[cite: 1].
3. Open the "Elevation Profile" tool, add your LIDAR map under layers, set Selection to "Selected Layer", and select your drawn line to generate an elevation graph[cite: 1].
4. Identify long sections with even rates of elevation change and note the specific elevations where gradient changes occur[cite: 1]. Smooth out real-world gradient changes by estimating where the middle of the arc would sit[cite: 1].

## Fixing Landscape Collision & Placing KML Markers
* **Landscape Collision:** If your camera or character falls beneath the terrain, select a tile in select mode, right-click, and choose "Regenerate landscape collision"[cite: 1].
* **KML Markers:** To place Google Earth KML markers, import the file into the Content Browser, switch to Route Building Mode (Shift+7), select "Use Guides", and add the KML asset under the `KMLSource` section[cite: 1]. Ensure "Show Placement Guides" is ticked and click "Use Selected Assets"[cite: 1]. If markers appear at sea level, regenerate the landscape collision so they sit on top of the terrain[cite: 1].

## LIDAR Data Resources
Below is a consolidated list of sources for downloading LIDAR data[cite: 1]:
* **Austria:** [data.gv.at](https://www.data.gv.at/katalog/de/dataset/dgm#resources) (10m) | [data.bev.gv.at](https://data.bev.gv.at/geonetwork/srv/ger/catalog.search) (1m)[cite: 1]
* **Belgium:** [Wallony](https://geoportail.wallonie.be/catalogue/cd7578ef-c726-46cb-a29e-a90b3d4cd368.html) | [Flanders](https://www.vlaanderen.be/digitaal-vlaanderen/onze-oplossingen/earth-observation-data-science-eodas/het-digitaal-hoogtemodel/digitaal-hoogtemodel-vlaanderen-ii)[cite: 1]
* **Czechia:** [Geoprohlížeč ČÚZK](https://ags.cuzk.gov.cz/geoprohlizec/)[cite: 1]
* **Denmark:** [Danmarks Højdemodel](https://dataforsyningen.dk/data/930)[cite: 1]
* **England:** [Defra Survey Data Download](https://environment.data.gov.uk/DefraDataDownload/?Mode=survey)[cite: 1]
* **Estonia:** [Estonian Land Board](https://geoportaal.maaamet.ee/eng/Spatial-Data/Elevation-data-p308.html)[cite: 1]
* **France:** [RGE ALTI](https://geoservices.ign.fr/rgealti) | [LiDAR HD](https://geoservices.ign.fr/lidarhd)[cite: 1]
* **Germany:** [Open LiDAR](https://rapidlasso.de/first-open-lidar-in-germany/) | [BKG](https://gdz.bkg.bund.de/index.php/default/digitale-geodaten/digitale-gelandemodelle.html) (Check specific regions like NRW, Bavaria, Saxony, etc. for local portals)[cite: 1]
* **Italy:** [Inspire Geoportal](https://inspire-geoportal.ec.europa.eu/results.html?country=it&view=details&theme=el) | [Geoportale Nazionale](http://www.pcn.minambiente.it/mattm/visualizzazione-metadati/)[cite: 1]
* **Japan:** [GSI Kiban](https://service.gsi.go.jp/kiban/app/map/)[cite: 1]
* **Norway:** [Høydedata](https://hoydedata.no/LaserInnsyn2/)[cite: 1]
* **Poland:** [Geoportal.gov.pl](https://www.geoportal.gov.pl/pl/dane/dane-pomiarowe-lidar-lidar/)[cite: 1]
* **Spain:** [CNIG](http://centrodedescargas.cnig.es/CentroDescargas/busquedaSerie.do?codSerie=MAPLI#)[cite: 1]
* **Slovakia:** [ZBGIS](https://zbgis.skgeodesy.sk/mkzbgis/en/teren?pos=48.800000,19.530000,8)[cite: 1]
* **Sweden:** [Lantmäteriet Skog](https://geotorget.lantmateriet.se/geodataprodukter/laserdata-nedladdning-skog) | [Grid 50](https://geotorget.lantmateriet.se/geodataprodukter/markhojdmodell-nedladdning-grid-50)[cite: 1]
* **Switzerland:** [Swisstopo](https://map.geo.admin.ch)[cite: 1]
* **USA:** [TNM Download v2](https://apps.nationalmap.gov/downloader/#/)[cite: 1]