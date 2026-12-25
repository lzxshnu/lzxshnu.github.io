var wms_layers = [];

var format_nayta_population_density_0 = new ol.format.GeoJSON();
var features_nayta_population_density_0 = format_nayta_population_density_0.readFeatures(json_nayta_population_density_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_nayta_population_density_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_nayta_population_density_0.addFeatures(features_nayta_population_density_0);
var lyr_nayta_population_density_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_nayta_population_density_0, 
                style: style_nayta_population_density_0,
                popuplayertitle: 'nayta_population_density',
                interactive: true,
    title: 'nayta_population_density<br />\
    <img src="styles/legend/nayta_population_density_0_0.png" /> 0 - 1500<br />\
    <img src="styles/legend/nayta_population_density_0_1.png" /> 1500 - 2285<br />\
    <img src="styles/legend/nayta_population_density_0_2.png" /> 2285 - 3364<br />\
    <img src="styles/legend/nayta_population_density_0_3.png" /> 3364 - 4956<br />\
    <img src="styles/legend/nayta_population_density_0_4.png" /> 4956 - 7500<br />\
    <img src="styles/legend/nayta_population_density_0_5.png" /> 7500 - 7500<br />' });

lyr_nayta_population_density_0.setVisible(true);
var layersList = [lyr_nayta_population_density_0];
lyr_nayta_population_density_0.set('fieldAliases', {'fid': 'fid', 'BoroCode': 'BoroCode', 'BoroName': 'BoroName', 'CountyFIPS': 'CountyFIPS', 'NTACode': 'NTACode', 'NTAName': 'NTAName', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', 'Population': 'Population', 'density': 'density', });
lyr_nayta_population_density_0.set('fieldImages', {'fid': '', 'BoroCode': '', 'BoroName': '', 'CountyFIPS': '', 'NTACode': '', 'NTAName': '', 'Shape_Leng': '', 'Shape_Area': '', 'Population': '', 'density': '', });
lyr_nayta_population_density_0.set('fieldLabels', {'fid': 'no label', 'BoroCode': 'no label', 'BoroName': 'no label', 'CountyFIPS': 'no label', 'NTACode': 'no label', 'NTAName': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', 'Population': 'no label', 'density': 'no label', });
lyr_nayta_population_density_0.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});