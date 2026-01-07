var wms_layers = [];
var baseLayer = new ol.layer.Group({
    'title': '',
    layers: [
new ol.layer.Tile({
    'title': 'OSM DE',
    'type': 'base',
    source: new ol.source.XYZ({
        url: 'http://tile.openstreetmap.de/tiles/osmde/{z}/{x}/{y}.png',
        attributions: [new ol.Attribution({html: '&copy; <a href="http://openstreetmap.org">OpenStreetMap</a> contributors,<a href="http://creativecommons.org/licenses/by-sa/2.0/">CC-BY-SA</a>'})]
    })
})
]
});
var format_JumlahMuridNegeridanSwasta_0 = new ol.format.GeoJSON();
var features_JumlahMuridNegeridanSwasta_0 = format_JumlahMuridNegeridanSwasta_0.readFeatures(json_JumlahMuridNegeridanSwasta_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JumlahMuridNegeridanSwasta_0 = new ol.source.Vector({
    attributions: [new ol.Attribution({html: '<a href=""></a>'})],
});
jsonSource_JumlahMuridNegeridanSwasta_0.addFeatures(features_JumlahMuridNegeridanSwasta_0);var lyr_JumlahMuridNegeridanSwasta_0 = new ol.layer.Vector({
                declutter: true,
                source:jsonSource_JumlahMuridNegeridanSwasta_0, 
                style: style_JumlahMuridNegeridanSwasta_0,
    title: 'Jumlah Murid Negeri dan Swasta<br />\
    <img src="styles/legend/JumlahMuridNegeridanSwasta_0_0.png" /> Rendah<br />\
    <img src="styles/legend/JumlahMuridNegeridanSwasta_0_1.png" /> Sedang<br />\
    <img src="styles/legend/JumlahMuridNegeridanSwasta_0_2.png" /> Tinggi<br />'
        });

lyr_JumlahMuridNegeridanSwasta_0.setVisible(true);
var layersList = [baseLayer,lyr_JumlahMuridNegeridanSwasta_0];
lyr_JumlahMuridNegeridanSwasta_0.set('fieldAliases', {'WADMKC': 'WADMKC', 'JMSKSMPNGR': 'JMSKSMPNGR', 'JMSKSMPSWS': 'JMSKSMPSWS', 'JMSNGR+SWS': 'JMSNGR+SWS', 'JMGRNGRI': 'JMGRNGRI', 'JMGRSWSTA': 'JMGRSWSTA', 'JMGNGR+SWS': 'JMGNGR+SWS', 'JMMRDNGR': 'JMMRDNGR', 'JMMRDSWST': 'JMMRDSWST', 'JMRDNG+SWS': 'JMRDNG+SWS', });
lyr_JumlahMuridNegeridanSwasta_0.set('fieldImages', {'WADMKC': 'TextEdit', 'JMSKSMPNGR': 'TextEdit', 'JMSKSMPSWS': 'TextEdit', 'JMSNGR+SWS': 'TextEdit', 'JMGRNGRI': 'TextEdit', 'JMGRSWSTA': 'TextEdit', 'JMGNGR+SWS': 'TextEdit', 'JMMRDNGR': 'TextEdit', 'JMMRDSWST': 'TextEdit', 'JMRDNG+SWS': 'TextEdit', });
lyr_JumlahMuridNegeridanSwasta_0.set('fieldLabels', {'WADMKC': 'inline label', 'JMSKSMPNGR': 'inline label', 'JMSKSMPSWS': 'inline label', 'JMSNGR+SWS': 'inline label', 'JMGRNGRI': 'inline label', 'JMGRSWSTA': 'inline label', 'JMGNGR+SWS': 'inline label', 'JMMRDNGR': 'inline label', 'JMMRDSWST': 'inline label', 'JMRDNG+SWS': 'inline label', });
lyr_JumlahMuridNegeridanSwasta_0.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});