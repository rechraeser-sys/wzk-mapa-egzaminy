var wms_layers = [];

var format_jangielski_0 = new ol.format.GeoJSON();
var features_jangielski_0 = format_jangielski_0.readFeatures(json_jangielski_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_jangielski_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_jangielski_0.addFeatures(features_jangielski_0);
var lyr_jangielski_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_jangielski_0, 
                style: style_jangielski_0,
                popuplayertitle: '[%] j.angielski',
                interactive: true,
    title: '[%] j.angielski<br />\
    <img src="styles/legend/jangielski_0_0.png" /> 1,10 - 2,00<br />\
    <img src="styles/legend/jangielski_0_1.png" /> 2,01 - 4,00<br />\
    <img src="styles/legend/jangielski_0_2.png" /> 4,01 - 6,00<br />\
    <img src="styles/legend/jangielski_0_3.png" /> 6,01 - 8,00<br />\
    <img src="styles/legend/jangielski_0_4.png" /> 8,01 - 10,00<br />' });
var format_jpolski_1 = new ol.format.GeoJSON();
var features_jpolski_1 = format_jpolski_1.readFeatures(json_jpolski_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_jpolski_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_jpolski_1.addFeatures(features_jpolski_1);
var lyr_jpolski_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_jpolski_1, 
                style: style_jpolski_1,
                popuplayertitle: '[%] j.polski',
                interactive: true,
    title: '[%] j.polski<br />\
    <img src="styles/legend/jpolski_1_0.png" /> -3,70 - -2,01<br />\
    <img src="styles/legend/jpolski_1_1.png" /> -2,00 - -0,01<br />\
    <img src="styles/legend/jpolski_1_2.png" /> 0,00 - 2,00<br />\
    <img src="styles/legend/jpolski_1_3.png" /> 2,01 - 4,00<br />\
    <img src="styles/legend/jpolski_1_4.png" /> 4,01 - 6,44<br />' });
var format_matematyka_2 = new ol.format.GeoJSON();
var features_matematyka_2 = format_matematyka_2.readFeatures(json_matematyka_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_matematyka_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_matematyka_2.addFeatures(features_matematyka_2);
var lyr_matematyka_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_matematyka_2, 
                style: style_matematyka_2,
                popuplayertitle: '[%] matematyka',
                interactive: true,
    title: '[%] matematyka<br />\
    <img src="styles/legend/matematyka_2_0.png" /> -5,20 - -4,01<br />\
    <img src="styles/legend/matematyka_2_1.png" /> -4,00 - -2,01<br />\
    <img src="styles/legend/matematyka_2_2.png" /> -2,00 - -0,01<br />\
    <img src="styles/legend/matematyka_2_3.png" /> 0,00 - 1,65<br />' });

lyr_jangielski_0.setVisible(true);lyr_jpolski_1.setVisible(true);lyr_matematyka_2.setVisible(true);
var layersList = [lyr_jangielski_0,lyr_jpolski_1,lyr_matematyka_2];
lyr_jangielski_0.set('fieldAliases', {'JPT_KOD_JE': 'JPT_KOD_JE', 'nazwa': 'nazwa', ' wskaźnik': ' wskaźnik', ' 2020_2024_angielski': ' 2020_2024_angielski', ' 2025_angielski': ' 2025_angielski', });
lyr_jpolski_1.set('fieldAliases', {'JPT_KOD_JE': 'JPT_KOD_JE', 'nazwa': 'nazwa', ' wskaźnik': ' wskaźnik', ' 2020_2024_j.polski': ' 2020_2024_j.polski', ' 2025_j.polski': ' 2025_j.polski', });
lyr_matematyka_2.set('fieldAliases', {'JPT_KOD_JE': 'JPT_KOD_JE', 'nazwa': 'nazwa', ' wskaźnik': ' wskaźnik', ' 2020_2024_matematyka': ' 2020_2024_matematyka', ' 2025_matematyka': ' 2025_matematyka', });
lyr_jangielski_0.set('fieldImages', {'JPT_KOD_JE': 'TextEdit', 'nazwa': 'TextEdit', ' wskaźnik': 'TextEdit', ' 2020_2024_angielski': 'TextEdit', ' 2025_angielski': 'TextEdit', });
lyr_jpolski_1.set('fieldImages', {'JPT_KOD_JE': 'TextEdit', 'nazwa': 'TextEdit', ' wskaźnik': 'TextEdit', ' 2020_2024_j.polski': 'TextEdit', ' 2025_j.polski': 'TextEdit', });
lyr_matematyka_2.set('fieldImages', {'JPT_KOD_JE': 'TextEdit', 'nazwa': 'TextEdit', ' wskaźnik': 'TextEdit', ' 2020_2024_matematyka': 'TextEdit', ' 2025_matematyka': 'TextEdit', });
lyr_jangielski_0.set('fieldLabels', {'JPT_KOD_JE': 'hidden field', 'nazwa': 'inline label - always visible', ' wskaźnik': 'inline label - always visible', ' 2020_2024_angielski': 'inline label - always visible', ' 2025_angielski': 'inline label - always visible', });
lyr_jpolski_1.set('fieldLabels', {'JPT_KOD_JE': 'hidden field', 'nazwa': 'inline label - always visible', ' wskaźnik': 'inline label - always visible', ' 2020_2024_j.polski': 'inline label - always visible', ' 2025_j.polski': 'inline label - always visible', });
lyr_matematyka_2.set('fieldLabels', {'JPT_KOD_JE': 'hidden field', 'nazwa': 'inline label - always visible', ' wskaźnik': 'inline label - always visible', ' 2020_2024_matematyka': 'inline label - always visible', ' 2025_matematyka': 'inline label - always visible', });
lyr_matematyka_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});