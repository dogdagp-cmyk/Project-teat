var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Untitledmap1_1 = new ol.format.GeoJSON();
var features_Untitledmap1_1 = format_Untitledmap1_1.readFeatures(json_Untitledmap1_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Untitledmap1_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Untitledmap1_1.addFeatures(features_Untitledmap1_1);
var lyr_Untitledmap1_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Untitledmap1_1, 
                style: style_Untitledmap1_1,
                popuplayertitle: 'Untitled map- สถนที่ท่องเที่ยวในอุบล (1)',
                interactive: true,
                title: '<img src="styles/legend/Untitledmap1_1.png" /> Untitled map- สถนที่ท่องเที่ยวในอุบล (1)'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_Untitledmap1_1.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_Untitledmap1_1];
lyr_Untitledmap1_1.set('fieldAliases', {'name': 'name', 'description': 'description', });
lyr_Untitledmap1_1.set('fieldImages', {'name': 'TextEdit', 'description': 'TextEdit', });
lyr_Untitledmap1_1.set('fieldLabels', {'name': 'no label', 'description': 'no label', });
lyr_Untitledmap1_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});