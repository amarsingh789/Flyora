
    {/* let mapToken = maptoken
    console.log(mapToken) */}
    mapboxgl.accessToken = mapToken
    const map = new mapboxgl.Map({
        container: 'map', // container ID
        center: listing.geometry.coordinates, // starting position [lng, lat]. Note that lat must be set between -90 and 90
        zoom: 12 // starting zoom
    });

    console.log(listing.geometry.coordinates)
    const marker = new mapboxgl.Marker({ color: 'black'})
        .setLngLat(listing.geometry.coordinates) //Listing.geometry.coordinates
        .setPopup(new mapboxgl.Popup({offset: 25})
        .setHTML(`<h4>${listing.title}</h4><p>Exact location provided after booking</p>`))
        .addTo(map);



    // const el = document.createElement('div');
    // el.className = 'marker';
    // el.style.backgroundImage = 'url(/assets/home.png)';
    // el.style.width = '40px';
    // el.style.height = '40px';
    // el.style.backgroundSize = 'cover';
    // el.style.borderRadius = '50%';

    // new mapboxgl.Marker(el)
    // .setLngLat(listing.geometry.coordinates)
    // .setPopup(
    //     new mapboxgl.Popup({ offset: 25 })
    //     .setHTML(`<h4>${listing.title}</h4><p>Exact location provided after booking</p>`)
    // )
    // .addTo(map);    
    //      map.on('load', () => {
    //     // Load an image from an external URL.
    //     map.loadImage(
    //         '/assets/home.png',
    //         (error, image) => {
    //             if (error) throw error;

    //             // Add the image to the map style.
    //             if(!map.hasImage('home')){
    //                 map.addImage('home', image);
    //             }

    //             // Add a data source containing one point feature.
    //             map.addSource('point', {
    //                 'type': 'geojson',
    //                 'data': {
    //                     'type': 'FeatureCollection',
    //                     'features': [
    //                         {
    //                             'type': 'Feature',
    //                             'geometry': {
    //                                 'type': 'Point',
    //                                 'coordinates': listing.geometry.coordinates
    //                             },
    //                             properties: {
    //                                 title: listing.title,
    //                                 description: 'Exact location provided after booking'
    //                             }
    //                         }
    //                     ]
    //                 }
    //             });

    //             // Add a layer to use the image to represent the data.
    //             map.addLayer({
    //                 'id': 'points',
    //                 'type': 'symbol',
    //                 'source': 'point', // reference the data source
    //                 'layout': {
    //                     'icon-image': 'home', // reference the image
    //                     'icon-size': 0.25,
    //                     'icon-allow-overlap': true,
    //                     'text-field': ['get', 'title'],
    //                     'text-offset': [0, 1.2],
    //                     'text-anchor': 'top'
    //                 },
    //                 paint: {
    //                     'text-color': '#111'
    //                 }
    //             });
    //             //Step 5: Popup functionality add karo
    //             map.on('click', 'points', (e) => {
    //                 const coordinates = e.features[0].geometry.coordinates.slice();
    //                 const {title, description} = e.features[0].properties

    //                 new mapboxgl.Popup({offset: 25})
    //                 .setLngLat(coordinates)
    //                 .setHTML(`<h4>${title}</h4><p>${description}</p>`)
    //                 .addTo(map);
    //             });

    //         }
    //     );
    // });